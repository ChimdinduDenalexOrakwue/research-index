"""Dual-mode (`-B` and `PYTHONOPTIMIZE=1 -OB`) verification suite for embedded portfolio videos.

Strictly contains zero `ast.Assert` statements so every check executes identically
under both standard (`-B`) and optimized (`PYTHONOPTIMIZE=1 -OB`) Python runs.
"""

from __future__ import annotations

import ast
import functools
import hashlib
import http.server
import json
import os
import re
import socketserver
import struct
import subprocess
import threading
import urllib.request
from pathlib import Path
from typing import Any

TESTS_DIR = Path(__file__).resolve().parent
WEB_ROOT = TESTS_DIR.parent
REPO_ROOT = WEB_ROOT.parent.parent
PUBLIC_DIR = WEB_ROOT / "public"
DIST_DIR = WEB_ROOT / "dist"
SCIENCE_VIDEOS_SRC = WEB_ROOT.parent / "videos"
AI_VIDEOS_SRC = REPO_ROOT / "efficient_learning_lab" / "videos"

MAX_CF_PAGES_BYTES = 25 * 1024 * 1024

AI_VIDEO_SLUGS: tuple[str, ...] = (
    "tessera_2bit_lattices",
    "living_memory",
    "dualfast_attention",
    "isobit_proper_time",
    "equinox_parallel_decoding",
)

SCIENCE_VIDEO_SLUGS: tuple[str, ...] = (
    "thermoab_antibodies",
    "qldpc_quantum_codes",
    "thermorna_folding",
    "thermoidp_droplets",
    "solid_electrolytes",
    "openadmet_drug_safety",
    "bbb_brain_entry",
    "huntington_kinetics",
    "metalbio_kernels",
    "metalgraph_hybrid_kernels",
    "sievetok_metal_kernels",
    "gpu_serving_kernels",
    "dna_storage_bounds",
    "erdos_and_lean_proofs",
    "italian_cipher_1520",
    "ancient_scripts_khipu",
)

ALL_21_SLUGS: tuple[str, ...] = AI_VIDEO_SLUGS + SCIENCE_VIDEO_SLUGS

BANNED_VISIBLE_RE = re.compile(
    r"\b("
    r"breakthroughs?|revolutionary|groundbreaking|flagships?|"
    r"sota|state-of-the-art|frontiers?|unprecedented|"
    r"unlocks?|unlocked|supercharges?|game-changing|"
    r"magic(?:al)?|paradigms?|crushes|crush|dominates?|slams?|world-first|"
    r"episode\s*\d+|ep\.\s*\d+|swarm|kill\s*gate|zero-trust|sprint\s*\d+|wave\s*\d+"
    r")\b",
    re.IGNORECASE,
)


def _require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def _sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _jpeg_dimensions(path: Path) -> tuple[int, int]:
    data = path.read_bytes()
    _require(len(data) >= 4 and data[:2] == b"\xff\xd8", f"Invalid JPEG SOI header: {path.name}")
    pos = 2
    sof_markers = {
        0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7,
        0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF,
    }
    while pos + 4 <= len(data):
        if data[pos] != 0xFF:
            pos += 1
            continue
        while pos < len(data) and data[pos] == 0xFF:
            pos += 1
        if pos >= len(data):
            break
        marker = data[pos]
        pos += 1
        if marker in (0xD8, 0xD9, 0x01) or 0xD0 <= marker <= 0xD7:
            continue
        if pos + 2 > len(data):
            break
        seg_len = struct.unpack(">H", data[pos : pos + 2])[0]
        if marker in sof_markers:
            _require(pos + 7 <= len(data), f"Truncated JPEG SOF segment: {path.name}")
            height, width = struct.unpack(">HH", data[pos + 3 : pos + 7])
            return width, height
        pos += seg_len
    raise AssertionError(f"Could not parse JPEG dimensions for {path.name}")


def _find_playwright_and_chromium() -> tuple[Path, Path]:
    home = Path.home()
    pw_dirs = sorted(home.glob(".npm/_npx/*/node_modules/playwright"))
    _require(len(pw_dirs) > 0, "Playwright node package not found in ~/.npm/_npx cache")
    # Prefer the Playwright install whose version matches our Chromium cache (non-alpha first if available)
    selected_pw = pw_dirs[0]
    for candidate in pw_dirs:
        pkg = json.loads((candidate / "package.json").read_text(encoding="utf-8"))
        if "alpha" not in str(pkg.get("version", "")):
            selected_pw = candidate
            break
    node_path = selected_pw.parent

    chrome_candidates = sorted(
        list(home.glob("Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-mac-*/chrome-headless-shell"))
        + list(home.glob("Library/Caches/ms-playwright/chromium-*/chrome-mac-*/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"))
        + list(home.glob(".cache/ms-playwright/chromium_headless_shell-*/chrome-linux/headless_shell"))
    )
    _require(len(chrome_candidates) > 0, "Installed Playwright Chromium binary not found in cache")
    return node_path, chrome_candidates[-1]


class _RangeAwareHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP/1.1 static server supporting RFC-9110 Range 206 with exact Content-Length."""

    protocol_version = "HTTP/1.1"

    def end_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def do_GET(self) -> None:  # noqa: N802
        range_header = self.headers.get("Range")
        if not range_header:
            super().do_GET()
            return
        path_str = self.translate_path(self.path)
        if not os.path.isfile(path_str):
            self.send_error(404)
            return
        file_size = os.path.getsize(path_str)
        match = re.match(r"bytes=(\d+)-(\d*)", range_header.strip())
        if not match:
            self.send_error(416)
            return
        start = int(match.group(1))
        end = int(match.group(2)) if match.group(2) else file_size - 1
        end = min(end, file_size - 1)
        if start < 0 or start >= file_size or end < start:
            self.send_error(416)
            return
        length = end - start + 1
        ctype = self.guess_type(path_str)
        self.send_response(206)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(length))
        self.end_headers()
        with open(path_str, "rb") as fh:
            fh.seek(start)
            remaining = length
            while remaining > 0:
                chunk = fh.read(min(65536, remaining))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except BrokenPipeError:
                    break
                remaining -= len(chunk)

    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return


class _ReusableTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def _start_dist_server() -> tuple[_ReusableTCPServer, str]:
    handler = functools.partial(_RangeAwareHandler, directory=str(DIST_DIR))
    server = _ReusableTCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}"


def test_zero_ast_assert_across_portfolio_python_files() -> None:
    py_files = [
        p
        for p in WEB_ROOT.rglob("*.py")
        if "node_modules" not in p.parts and "dist" not in p.parts
    ]
    _require(len(py_files) >= 2, "Expected test_portfolio_web.py and tests/test_portfolio_videos.py")
    offenders: list[str] = []
    for py_file in py_files:
        tree = ast.parse(py_file.read_text(encoding="utf-8"), filename=str(py_file))
        for node in ast.walk(tree):
            if isinstance(node, ast.Assert):
                offenders.append(f"{py_file.relative_to(WEB_ROOT)}:{node.lineno}")
    _require(not offenders, f"Found ast.Assert statements: {offenders}")


def test_hosting_gitignore_sync_script_and_cors_headers() -> None:
    gitignore = (WEB_ROOT / ".gitignore").read_text(encoding="utf-8")
    _require("public/videos/*.mp4" in gitignore, "Missing public/videos/*.mp4 in portfolio_web/.gitignore")

    pkg = json.loads((WEB_ROOT / "package.json").read_text(encoding="utf-8"))
    scripts = pkg.get("scripts", {})
    _require("sync-videos.mjs" in scripts.get("prebuild", ""), "package.json prebuild must run sync-videos.mjs")
    _require("sync-videos.mjs" in scripts.get("predev", ""), "package.json predev must run sync-videos.mjs")
    _require((WEB_ROOT / "scripts" / "sync-videos.mjs").is_file(), "Missing scripts/sync-videos.mjs")

    pub_routes = (PUBLIC_DIR / "_routes.json").read_text(encoding="utf-8")
    dist_routes = (DIST_DIR / "_routes.json").read_text(encoding="utf-8")
    _require(pub_routes == dist_routes, "dist/_routes.json must match public/_routes.json")
    _require(
        json.loads(pub_routes)
        == {
            "version": 1,
            "include": ["/videos/*.mp4", "/papers/DualFast_EfficientLearning_v1.pdf"],
            "exclude": [],
        },
        "public/_routes.json must scope Worker strictly to /videos/*.mp4 and /papers/DualFast_EfficientLearning_v1.pdf",
    )

    pub_headers = (PUBLIC_DIR / "_headers").read_text(encoding="utf-8")
    dist_headers = (DIST_DIR / "_headers").read_text(encoding="utf-8")
    _require(pub_headers == dist_headers, "dist/_headers must match public/_headers")
    for expected in (
        "https://denalex-computational-science.pages.dev/*",
        "X-Robots-Tag: index, follow",
        "https://research-index-4t5.pages.dev/*",
        "X-Robots-Tag: noindex",
        "/videos/*",
        "Access-Control-Allow-Origin: *",
        "Cache-Control: public, max-age=86400",
    ):
        _require(expected in pub_headers, f"Missing required _headers directive: {expected}")


def test_dist_videos_contains_21_mp4s_21_posters_21_vtts() -> None:
    pub_videos = PUBLIC_DIR / "videos"
    dist_videos = DIST_DIR / "videos"
    _require(pub_videos.is_dir(), "Missing public/videos/")
    _require(dist_videos.is_dir(), "Missing dist/videos/ (run npm run build first)")

    for slug in ALL_21_SLUGS:
        src_dir = SCIENCE_VIDEOS_SRC if slug in SCIENCE_VIDEO_SLUGS else AI_VIDEOS_SRC
        src_mp4 = src_dir / f"{slug}.mp4"
        pub_mp4 = pub_videos / f"{slug}.mp4"
        dist_mp4 = dist_videos / f"{slug}.mp4"
        _require(src_mp4.is_file(), f"Missing source MP4: {src_mp4}")
        _require(pub_mp4.is_file(), f"Missing public MP4: {pub_mp4}")
        _require(dist_mp4.is_file(), f"Missing dist MP4: {dist_mp4}")
        _require(0 < dist_mp4.stat().st_size < MAX_CF_PAGES_BYTES, f"{slug}.mp4 exceeds 25 MiB limit")
        src_sha = _sha256_file(src_mp4)
        _require(_sha256_file(pub_mp4) == src_sha, f"public/videos/{slug}.mp4 SHA-256 mismatch")
        _require(_sha256_file(dist_mp4) == src_sha, f"dist/videos/{slug}.mp4 SHA-256 mismatch")

    for slug in ALL_21_SLUGS:
        pub_jpg = pub_videos / f"{slug}.jpg"
        dist_jpg = dist_videos / f"{slug}.jpg"
        pub_vtt = pub_videos / f"{slug}.vtt"
        dist_vtt = dist_videos / f"{slug}.vtt"
        _require(pub_jpg.is_file() and dist_jpg.is_file(), f"Missing poster for {slug}")
        _require(pub_vtt.is_file() and dist_vtt.is_file(), f"Missing VTT for {slug}")

        max_jpg = 100 * 1024 if slug in SCIENCE_VIDEO_SLUGS else 120 * 1024
        _require(0 < pub_jpg.stat().st_size < max_jpg, f"Poster {slug}.jpg exceeds budget ({pub_jpg.stat().st_size} B)")
        _require(_jpeg_dimensions(pub_jpg) == (1280, 720), f"Poster {slug}.jpg must be 1280x720")
        _require(_sha256_file(pub_jpg) == _sha256_file(dist_jpg), f"dist poster SHA-256 mismatch: {slug}.jpg")

        src_vtt = (SCIENCE_VIDEOS_SRC if slug in SCIENCE_VIDEO_SLUGS else AI_VIDEOS_SRC) / f"{slug}.vtt"
        _require(src_vtt.is_file(), f"Missing canonical VTT: {src_vtt}")
        vtt_sha = _sha256_file(src_vtt)
        _require(_sha256_file(pub_vtt) == vtt_sha, f"public VTT SHA-256 mismatch: {slug}.vtt")
        _require(_sha256_file(dist_vtt) == vtt_sha, f"dist VTT SHA-256 mismatch: {slug}.vtt")
        _require(dist_vtt.read_text(encoding="utf-8").startswith("WEBVTT"), f"{slug}.vtt must begin with WEBVTT")


def test_live_http_media_and_headless_playwright_e2e() -> None:
    node_path, chrome_bin = _find_playwright_and_chromium()
    server, base_url = _start_dist_server()
    try:
        # 1. Verify all 21 canonical .mp4 (HEAD + Range 0-1 -> 206 with exact Content-Length) and .vtt files
        for slug in ALL_21_SLUGS:
            mp4_req = urllib.request.Request(f"{base_url}/videos/{slug}.mp4", method="HEAD")
            with urllib.request.urlopen(mp4_req, timeout=10) as resp:
                _require(resp.status == 200, f"Expected 200 for /videos/{slug}.mp4, got {resp.status}")
                cl = int(resp.headers.get("Content-Length", "0"))
                _require(0 < cl < MAX_CF_PAGES_BYTES, f"Bad Content-Length for /videos/{slug}.mp4: {cl}")

            range_req = urllib.request.Request(
                f"{base_url}/videos/{slug}.mp4",
                headers={"Range": "bytes=0-1"},
            )
            with urllib.request.urlopen(range_req, timeout=10) as resp:
                _require(resp.status == 206, f"Expected 206 for Range 0-1 /videos/{slug}.mp4, got {resp.status}")
                _require(resp.headers.get("Content-Length") == "2", f"Expected Content-Length: 2 for {slug}.mp4")
                _require(len(resp.read()) == 2, f"Expected 2 bytes for Range 0-1 {slug}.mp4")

            with urllib.request.urlopen(f"{base_url}/videos/{slug}.vtt", timeout=10) as resp:
                _require(resp.status == 200, f"Expected 200 for /videos/{slug}.vtt, got {resp.status}")
                body = resp.read().decode("utf-8")
                _require(body.startswith("WEBVTT"), f"/videos/{slug}.vtt response did not start with WEBVTT")

        # 2. Run headless Chromium verification across desktop (1440x900) and mobile (390x844, hasTouch=true)
        pw_script = r"""
const { chromium } = require('playwright');

(async () => {
  const baseUrl = process.env.PORTFOLIO_BASE_URL;
  const chromeBin = process.env.PORTFOLIO_CHROME_BIN;
  const browser = await chromium.launch({ headless: true, executablePath: chromeBin });

  async function verifyViewport(viewport, label) {
    const context = await browser.newContext({
      viewport,
      hasTouch: label === 'mobile',
      isMobile: label === 'mobile',
    });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    const failedLocal = [];

    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    page.on('response', (r) => {
      if (r.status() >= 400 && r.url().startsWith(baseUrl)) {
        failedLocal.push(`${r.status()} ${r.url()}`);
      }
    });
    page.on('requestfailed', (req) => {
      const txt = req.failure()?.errorText || '';
      if (req.url().startsWith(baseUrl) && !txt.includes('ERR_ABORTED')) {
        failedLocal.push(`FAILED ${req.url()} (${txt})`);
      }
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    const scrollH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= scrollH; y += 700) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(50);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);

    const overflowPx = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const posters = await page.evaluate(() => {
      const m = new Map();
      for (const img of document.querySelectorAll('img[src^="/videos/"]')) {
        m.set(img.getAttribute('src'), { complete: img.complete, w: img.naturalWidth, h: img.naturalHeight });
      }
      return [...m.entries()];
    });
    const visibleText = await page.evaluate(() => document.body.innerText);

    const uiAudit = await page.evaluate(() => ({
      statStrips: document.querySelectorAll('.stat-strip, .conjecture-tally-strip, .ai-paper-meter').length,
      catalogNums: document.querySelectorAll('.catalog-num, .catalog-num-mobile, .project-index').length,
      filterCounts: document.querySelectorAll('.filter-count').length,
      featuredHosts: document.querySelectorAll('.featured-meta-line, .project-host').length,
      catalogHeaders: document.querySelectorAll('.catalog-col-header').length,
      metalPkgCount: (document.body.innerText.match(/Metal\s+pkg/gi) || []).length,
      metalCardArchives: [...document.querySelectorAll('#metal-kernels a[data-download-btn="archive"]')].map((a) => ({
        href: a.getAttribute('href'),
        label: a.getAttribute('aria-label'),
        text: a.textContent?.trim() ?? '',
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
      })),
      catalogArchives: [...document.querySelectorAll('#catalog a[data-download-btn="archive"]')].map((a) => ({
        href: a.getAttribute('href'),
        label: a.getAttribute('aria-label'),
        text: a.textContent?.trim() ?? '',
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
      })),
      catalogButtonAlignment: (() => {
        const openBtn = document.querySelector('#catalog a.catalog-open-btn:not([data-download-btn])');
        const dlBtns = [...document.querySelectorAll('#catalog a[data-download-btn="archive"]')];
        const openRect = openBtn ? openBtn.getBoundingClientRect() : null;
        return {
          openHeight: openRect ? Math.round(openRect.height) : -1,
          downloads: dlBtns.map((btn) => {
            const r = btn.getBoundingClientRect();
            const row = btn.closest('.catalog-row');
            const vid = row?.querySelector('.catalog-video-btn')?.getBoundingClientRect();
            const links = row?.querySelector('.catalog-links')?.getBoundingClientRect();
            return {
              id: btn.getAttribute('data-download-id'),
              height: Math.round(r.height),
              width: Math.round(r.width),
              sameRowAsVideo: vid ? Math.abs(r.top - vid.top) <= 6 : true,
              sameRowAsLinks: links ? Math.abs(r.top - links.top) <= 6 : true,
            };
          }),
        };
      })(),
    }));

    const collapseChecks = [];
    for (const [secKey, gridSel] of [
      ['efficient-ai', '.ai-paper-grid'],
      ['metal-kernels', '.metal-kernels-grid'],
    ]) {
      const btn = page.locator(`[data-section-collapse="${secKey}"]`);
      const panel = page.locator(`[data-collapsible-panel="${secKey}"]`);
      await btn.scrollIntoViewIfNeeded();
      const readState = async () =>
        page.evaluate(
          ({ key, sel }) => {
            const b = document.querySelector(`[data-section-collapse="${key}"]`);
            const p = document.querySelector(`[data-collapsible-panel="${key}"]`);
            const g = document.querySelector(sel);
            const cs = p ? getComputedStyle(p) : null;
            return {
              expanded: b?.getAttribute('aria-expanded') ?? null,
              inertAttr: p ? p.hasAttribute('inert') : null,
              inertProp: p ? Boolean(p.inert) : null,
              gridCount: g ? 1 : 0,
              height: p ? Math.round(p.getBoundingClientRect().height) : -1,
              transitionDur: cs?.transitionDuration ?? '',
            };
          },
          { key: secKey, sel: gridSel },
        );

      const initial = await readState();
      if (label === 'mobile') {
        await btn.tap();
      } else {
        await btn.click();
      }
      await page.waitForTimeout(420);
      const collapsed = await readState();
      if (label === 'mobile') {
        await btn.tap();
      } else {
        await btn.click();
      }
      await page.waitForTimeout(420);
      const reopened = await readState();
      collapseChecks.push({ secKey, initial, collapsed, reopened });
    }

    let archiveTooltipCheck = null;
    if (label === 'desktop') {
      const archLink = page.locator('#catalog a[data-download-btn="archive"]').first();
      await archLink.scrollIntoViewIfNeeded();
      await archLink.hover();
      await page.waitForTimeout(220);
      archiveTooltipCheck = await page.evaluate(() => {
        const tip = document.querySelector('.icon-hover-tooltip.is-open');
        if (!tip) return null;
        const r = tip.getBoundingClientRect();
        return {
          text: tip.textContent?.trim() ?? '',
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          vw: window.innerWidth,
          vh: window.innerHeight,
        };
      });
      await page.mouse.move(10, 10);
      await page.waitForTimeout(180);
    }

    let featuredGpuArchives = [];
    if (label === 'desktop') {
      const filterBtn = page.locator('[data-filter-trigger="featured"]');
      await filterBtn.scrollIntoViewIfNeeded();
      await filterBtn.click();
      await page.locator('[data-filter-menu="featured"] [data-domain-option="gpu-kernels"]').click();
      await page.waitForTimeout(220);
      featuredGpuArchives = await page.evaluate(() =>
        [...document.querySelectorAll('#tools a[data-download-btn="archive"]')].map((a) => ({
          href: a.getAttribute('href'),
          label: a.getAttribute('aria-label'),
          text: a.textContent?.trim() ?? '',
          target: a.getAttribute('target'),
          rel: a.getAttribute('rel'),
        })),
      );
      await page.locator('[data-filter-clear="featured"]').click();
      await page.waitForTimeout(220);
    }

    const modals = [];
    let tooltipsChecked = 0;

    const triggers = label === 'desktop'
      ? [
          ['featured', '[data-featured-video-play="thermoab"]', '/videos/thermoab_antibodies.mp4', '/videos/thermoab_antibodies.vtt'],
          ['ai-isobit', '[data-video-play="isobit"]', '/videos/isobit_proper_time.mp4', '/videos/isobit_proper_time.vtt'],
          ['metal-bio', '[data-metal-video-play="metalbio"]', '/videos/metalbio_kernels.mp4', '/videos/metalbio_kernels.vtt'],
          ['catalog', '[data-catalog-video-play="solid-electrolytes"]', '/videos/solid_electrolytes.mp4', '/videos/solid_electrolytes.vtt'],
          ['history', '[data-history-video-play="italian-cipher-1520"]', '/videos/italian_cipher_1520.mp4', '/videos/italian_cipher_1520.vtt'],
        ]
      : [
          ['mobile-featured', '[data-featured-video-play="thermoab"]', '/videos/thermoab_antibodies.mp4', '/videos/thermoab_antibodies.vtt'],
          ['mobile-isobit', '[data-video-play="isobit"]', '/videos/isobit_proper_time.mp4', '/videos/isobit_proper_time.vtt'],
          ['mobile-metal', '[data-metal-video-play="metalgraph-hybrid"]', '/videos/metalgraph_hybrid_kernels.mp4', '/videos/metalgraph_hybrid_kernels.vtt'],
        ];

    for (const [kind, sel, expMp4, expVtt] of triggers) {
      const btn = page.locator(sel);
      await btn.scrollIntoViewIfNeeded();
      if (label === 'mobile') {
        await btn.tap();
      } else {
        await btn.click();
      }
      await page.waitForSelector('[data-video-lightbox]');
      await page.waitForTimeout(600);
      const info = await page.evaluate(async () => {
        const modal = document.querySelector('[data-video-lightbox]');
        const vid = modal?.querySelector('video');
        const domTrackCount = modal ? modal.querySelectorAll('track').length : -1;
        if (vid) {
          for (let attempt = 0; attempt < 30; attempt += 1) {
            if (vid.textTracks.length > 0) break;
            await new Promise((r) => setTimeout(r, 80));
          }
        }
        const trackModesInitial = vid ? Array.from(vid.textTracks).map((t) => t.mode) : [];
        const firstTrack = vid && vid.textTracks.length > 0 ? vid.textTracks[0] : null;
        let toggleWorked = false;
        let cueCount = 0;
        if (firstTrack) {
          firstTrack.mode = 'showing';
          toggleWorked = firstTrack.mode === 'showing';
          cueCount = firstTrack.cues ? firstTrack.cues.length : 0;
          firstTrack.mode = 'disabled';
        }
        const dlBtn = modal?.querySelector('a[data-download-btn="archive"]');
        return {
          modalId: modal?.getAttribute('data-video-lightbox'),
          videoSrc: vid?.getAttribute('src'),
          crossOrigin: vid?.getAttribute('crossorigin'),
          playsInline: Boolean(vid?.playsInline && vid?.hasAttribute('webkit-playsinline')),
          preload: vid?.getAttribute('preload'),
          domTrackCount,
          trackKind: firstTrack?.kind ?? null,
          trackLang: firstTrack?.language ?? null,
          trackLabel: firstTrack?.label ?? null,
          trackModesInitial,
          toggleWorked,
          cueCount,
          errorCode: vid?.error ? vid.error.code : null,
          lightboxDownload: dlBtn
            ? {
                href: dlBtn.getAttribute('href'),
                label: dlBtn.getAttribute('aria-label'),
                text: dlBtn.textContent?.trim() ?? '',
              }
            : null,
        };
      });
      if (label === 'mobile') {
        await page.locator('[data-video-close]').tap();
      } else {
        await page.keyboard.press('Escape');
      }
      await page.waitForTimeout(150);
      const closed = (await page.locator('[data-video-lightbox]').count()) === 0;
      const focusRestored = label === 'desktop'
        ? await page.evaluate((s) => document.activeElement === document.querySelector(s), sel)
        : true;
      modals.push({ kind, expMp4, expVtt, closed, focusRestored, ...info });
    }

    if (label === 'desktop') {
      const tipBtns = page.locator('button.info-trigger');
      const totalTips = await tipBtns.count();
      const historyTips = page.locator('#history-scripts button.info-trigger');
      const hCount = await historyTips.count();
      const samples = [
        tipBtns.nth(0),
        tipBtns.nth(4),
        tipBtns.nth(10),
        historyTips.nth(0),
        historyTips.nth(hCount - 1),
        tipBtns.nth(totalTips - 1),
      ];
      for (const tb of samples) {
        await tb.scrollIntoViewIfNeeded();
        await tb.click();
        await page.waitForTimeout(80);
        const boxes = await page.evaluate(() =>
          [...document.querySelectorAll('[role="tooltip"]')].map((el) => {
            const r = el.getBoundingClientRect();
            return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, vw: window.innerWidth, vh: window.innerHeight };
          }),
        );
        if (boxes.length !== 1) {
          throw new Error(`Expected single-open tooltip, found ${boxes.length}`);
        }
        const b = boxes[0];
        if (b.left < 0 || b.right > b.vw + 1 || b.top < 0 || b.bottom > b.vh + 1) {
          throw new Error(`Tooltip clipped viewport: ${JSON.stringify(b)}`);
        }
        tooltipsChecked += 1;
      }
      await page.keyboard.press('Escape');
    }

    await context.close();
    return { label, overflowPx, consoleErrors, pageErrors, failedLocal, posters, modals, tooltipsChecked, visibleText, uiAudit, collapseChecks, archiveTooltipCheck, featuredGpuArchives };
  }

  const desktop = await verifyViewport({ width: 1440, height: 900 }, 'desktop');
  const mobile = await verifyViewport({ width: 390, height: 844 }, 'mobile');
  await browser.close();
  console.log(JSON.stringify({ desktop, mobile }));
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
"""
        env = dict(os.environ)
        env["NODE_PATH"] = str(node_path)
        env["PORTFOLIO_BASE_URL"] = base_url
        env["PORTFOLIO_CHROME_BIN"] = str(chrome_bin)

        proc = subprocess.run(
            ["node", "-e", pw_script],
            env=env,
            capture_output=True,
            text=True,
            timeout=90,
            check=False,
        )
        _require(
            proc.returncode == 0,
            f"Playwright verification failed (rc={proc.returncode}):\nSTDOUT:\n{proc.stdout}\nSTDERR:\n{proc.stderr}",
        )
        report = json.loads(proc.stdout)

        for key in ("desktop", "mobile"):
            entry = report[key]
            _require(entry["overflowPx"] == 0, f"{key} horizontal overflow: {entry['overflowPx']}px")
            _require(not entry["consoleErrors"], f"{key} console errors: {entry['consoleErrors']}")
            _require(not entry["pageErrors"], f"{key} page errors: {entry['pageErrors']}")
            _require(not entry["failedLocal"], f"{key} failed/404 requests: {entry['failedLocal']}")

            audit = entry["uiAudit"]
            _require(audit["statStrips"] == 0, f"{key} leaked marketing KPI strips/meters: {audit}")
            _require(audit["catalogNums"] == 0, f"{key} leaked item numbering: {audit}")
            _require(audit["filterCounts"] == 0, f"{key} leaked filter tab counts: {audit}")
            _require(audit["featuredHosts"] == 0, f"{key} leaked Featured URL/host line: {audit}")
            _require(audit["catalogHeaders"] == 0, f"{key} leaked Catalog top column header bar: {audit}")
            _require(audit["metalPkgCount"] == 0, f"{key} leaked removed 'Metal pkg' text: {audit}")

            expected_archive_specs = [
                {
                    "href": "https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1",
                    "label": "Download metalbio-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
                {
                    "href": "https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1",
                    "label": "Download metalgraph-hybrid-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
                {
                    "href": "https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1",
                    "label": "Download sievetok-metal-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
            ]
            _require(
                audit["metalCardArchives"] == expected_archive_specs,
                f"{key} #metal-kernels Download buttons mismatch: {audit['metalCardArchives']}",
            )
            _require(
                audit["catalogArchives"] == expected_archive_specs,
                f"{key} #catalog Download buttons mismatch: {audit['catalogArchives']}",
            )
            align = audit["catalogButtonAlignment"]
            _require(
                align["openHeight"] == 30 and len(align["downloads"]) == 3,
                f"{key} catalog button alignment check failed: {align}",
            )
            for dl in align["downloads"]:
                _require(
                    dl["height"] == align["openHeight"] and dl["sameRowAsVideo"] and dl["sameRowAsLinks"],
                    f"{key} catalog Download button height/row mismatch: {dl} vs openHeight={align['openHeight']}",
                )

            for c in entry["collapseChecks"]:
                init_s = c["initial"]
                coll_s = c["collapsed"]
                reop_s = c["reopened"]
                _require(
                    init_s["expanded"] == "true"
                    and init_s["inertAttr"] is False
                    and init_s["inertProp"] is False
                    and init_s["gridCount"] == 1
                    and init_s["height"] > 100
                    and "0.34s" in init_s["transitionDur"]
                    and coll_s["expanded"] == "false"
                    and coll_s["inertAttr"] is True
                    and coll_s["inertProp"] is True
                    and coll_s["gridCount"] == 1
                    and coll_s["height"] <= 1
                    and reop_s["expanded"] == "true"
                    and reop_s["inertAttr"] is False
                    and reop_s["inertProp"] is False
                    and reop_s["gridCount"] == 1
                    and reop_s["height"] > 100,
                    f"{key} smooth CSS Grid collapsible toggle failed for {c}",
                )

            posters = entry["posters"]
            _require(len(posters) == 21, f"{key} expected 21 unique posters, found {len(posters)}")
            for src, info in posters:
                _require(
                    info["complete"] and info["w"] == 1280 and info["h"] == 720,
                    f"{key} poster {src} failed 1280x720 load: {info}",
                )

            banned_hit = BANNED_VISIBLE_RE.search(entry["visibleText"])
            _require(
                banned_hit is None,
                f"{key} visible DOM leaked banned word: {banned_hit.group(0) if banned_hit else ''}",
            )

            expected_sha8_by_path = {
                f"/videos/{slug}.mp4": _sha256_file(
                    (SCIENCE_VIDEOS_SRC if slug in SCIENCE_VIDEO_SLUGS else AI_VIDEOS_SRC) / f"{slug}.mp4"
                )[:8]
                for slug in ALL_21_SLUGS
            }
            for m in entry["modals"]:
                expected_busted = f"{m['expMp4']}?v={expected_sha8_by_path[m['expMp4']]}"
                _require(m["videoSrc"] == expected_busted, f"Modal {m['kind']} src mismatch: {m} vs {expected_busted}")
                _require(m["domTrackCount"] == 0, f"Modal {m['kind']} must not render DOM <track> children: {m}")
                _require(
                    m["trackKind"] == "captions" and m["trackLang"] == "en" and m["trackLabel"] == "English",
                    f"Modal {m['kind']} programmatic TextTrack mismatch: {m}",
                )
                _require(m["cueCount"] > 0, f"Modal {m['kind']} expected parsed VTT cues > 0: {m}")
                _require(m["crossOrigin"] is None, f"Modal {m['kind']} must not set crossOrigin: {m}")
                _require(m["playsInline"], f"Modal {m['kind']} missing playsInline/webkit-playsinline: {m}")
                _require(m["preload"] == "auto", f"Modal {m['kind']} expected preload=auto: {m}")
                _require(
                    len(m["trackModesInitial"]) >= 1 and all(mode == "disabled" for mode in m["trackModesInitial"]),
                    f"Modal {m['kind']} captions must start disabled: {m['trackModesInitial']}",
                )
                _require(m["toggleWorked"], f"Modal {m['kind']} user CC toggle failed: {m}")
                _require(m["errorCode"] is None, f"Modal {m['kind']} video error: {m}")
                _require(m["closed"], f"Modal {m['kind']} did not close cleanly")
                _require(m["focusRestored"], f"Modal {m['kind']} did not restore focus on Escape")

        _require(len(report["desktop"]["modals"]) == 5, "Expected 5 desktop modal checks (incl. IsoBit & MetalBio)")
        _require(len(report["mobile"]["modals"]) == 3, "Expected 3 mobile touch modal checks (incl. IsoBit & MetalGraph Hybrid)")
        metal_modal = next(m for m in report["desktop"]["modals"] if m["kind"] == "metal-bio")
        _require(
            metal_modal["lightboxDownload"]
            == {
                "href": "https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1",
                "label": "Download metalbio-v0.1.0.tar.gz",
                "text": "Download ↓",
            },
            f"MetalBio VideoLightbox missing Download ↓ button: {metal_modal}",
        )
        _require(
            report["desktop"]["featuredGpuArchives"]
            == [
                {
                    "href": "https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1",
                    "label": "Download metalbio-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
                {
                    "href": "https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1",
                    "label": "Download metalgraph-hybrid-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
                {
                    "href": "https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1",
                    "label": "Download sievetok-metal-v0.1.0.tar.gz",
                    "text": "Download ↓",
                    "target": "_blank",
                    "rel": "noopener noreferrer",
                },
            ],
            f"Featured GPU Kernels filter Download ↓ buttons mismatch: {report['desktop']['featuredGpuArchives']}",
        )
        _require(report["desktop"]["tooltipsChecked"] == 6, "Expected 6 tooltip checks on desktop")
        arch_tip = report["desktop"]["archiveTooltipCheck"]
        _require(
            arch_tip is not None
            and arch_tip["text"] == "Download metalbio-v0.1.0.tar.gz"
            and arch_tip["left"] >= 0
            and arch_tip["right"] <= arch_tip["vw"] + 1
            and arch_tip["top"] >= 0
            and arch_tip["bottom"] <= arch_tip["vh"] + 1,
            f"Desktop archive tooltip missing or clipped: {arch_tip}",
        )
    finally:
        server.shutdown()
        server.server_close()
