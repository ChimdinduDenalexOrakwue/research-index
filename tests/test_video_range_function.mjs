import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  SMALL_RANGE_BUFFER_LIMIT,
  createRangeSliceStream,
  isStrongEtag,
  matchesIfNoneMatch,
  matchesIfRange,
  onRequest,
  parseByteRange,
} from '../functions/videos/[file].ts';
import { VIDEO_ETAGS, VIDEO_SIZES } from '../functions/videos/videoSizes.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_ROOT, '..', '..');
const PUBLIC_VIDEOS_DIR = path.join(WEB_ROOT, 'public', 'videos');
const SOURCE_VIDEOS_DIR = path.resolve(WEB_ROOT, '..', 'videos');
const AI_SOURCE_VIDEOS_DIR = path.resolve(REPO_ROOT, 'efficient_learning_lab', 'videos');
const PUBLIC_ROUTES_JSON = path.join(WEB_ROOT, 'public', '_routes.json');
const WRANGLER_TOML = path.join(WEB_ROOT, 'wrangler.toml');
const WORKER_SRC = path.join(WEB_ROOT, 'functions', 'videos', '[file].ts');

const EXPECTED_FILES = [
  'ancient_scripts_khipu.mp4',
  'bbb_brain_entry.mp4',
  'dna_storage_bounds.mp4',
  'dualfast_attention.mp4',
  'equinox_parallel_decoding.mp4',
  'erdos_and_lean_proofs.mp4',
  'gpu_serving_kernels.mp4',
  'huntington_kinetics.mp4',
  'isobit_proper_time.mp4',
  'italian_cipher_1520.mp4',
  'living_memory.mp4',
  'metalbio_kernels.mp4',
  'metalgraph_hybrid_kernels.mp4',
  'openadmet_drug_safety.mp4',
  'qldpc_quantum_codes.mp4',
  'sievetok_metal_kernels.mp4',
  'solid_electrolytes.mp4',
  'tessera_2bit_lattices.mp4',
  'thermoab_antibodies.mp4',
  'thermoidp_droplets.mp4',
  'thermorna_folding.mp4',
];

const ALLOWLISTED_FILE = 'thermoab_antibodies.mp4';
const AI_ALLOWLISTED_FILE = 'isobit_proper_time.mp4';
const ORIGIN = 'https://denalex-computational-science.pages.dev';

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  const fd = fs.openSync(filePath, 'r');
  const buf = Buffer.allocUnsafe(64 * 1024);
  try {
    let n = 0;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      hash.update(buf.subarray(0, n));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest('hex');
}

function makeChunkedStream(totalBytes, chunkSize, tracker) {
  let produced = 0;
  return new ReadableStream(
    {
      pull(controller) {
        if (produced >= totalBytes) {
          controller.close();
          return;
        }
        const len = Math.min(chunkSize, totalBytes - produced);
        const chunk = new Uint8Array(len);
        for (let i = 0; i < len; i += 1) {
          chunk[i] = (produced + i) % 251;
        }
        produced += len;
        tracker.chunksPulled += 1;
        controller.enqueue(chunk);
      },
      cancel() {
        tracker.cancelled = true;
      },
    },
    new CountQueuingStrategy({ highWaterMark: 0 }),
  );
}

function expectedBytes(start, end) {
  const out = new Uint8Array(end - start + 1);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = (start + i) % 251;
  }
  return out;
}

function makeMockR2Bucket(objectsByKey) {
  const calls = { head: [], get: [] };
  return {
    calls,
    bucket: {
      async head(key) {
        calls.head.push(key);
        const obj = objectsByKey[key];
        if (!obj) return null;
        return { size: obj.size, etag: obj.etag, httpEtag: obj.httpEtag };
      },
      async get(key, options) {
        calls.get.push({ key, options });
        const obj = objectsByKey[key];
        if (!obj) return null;
        const offset = options?.range?.offset ?? 0;
        const length = options?.range?.length ?? obj.size - offset;
        const slice = expectedBytes(offset, offset + length - 1);
        return {
          size: obj.size,
          etag: obj.etag,
          httpEtag: obj.httpEtag,
          body: new ReadableStream({
            start(controller) {
              const chunkSize = 65536;
              for (let i = 0; i < slice.byteLength; i += chunkSize) {
                controller.enqueue(slice.subarray(i, Math.min(slice.byteLength, i + chunkSize)));
              }
              controller.close();
            },
          }),
          async arrayBuffer() {
            return slice.buffer.slice(slice.byteOffset, slice.byteOffset + slice.byteLength);
          },
        };
      },
    },
  };
}

test('VIDEO_SIZES and VIDEO_ETAGS match all 21 canonical Hub MP4s on disk', () => {
  assert.deepEqual(Object.keys(VIDEO_SIZES), EXPECTED_FILES);
  assert.deepEqual(Object.keys(VIDEO_ETAGS), EXPECTED_FILES);
  assert.equal(SMALL_RANGE_BUFFER_LIMIT, 512 * 1024);
  for (const fileName of EXPECTED_FILES) {
    const pubPath = path.join(PUBLIC_VIDEOS_DIR, fileName);
    const sciPath = path.join(SOURCE_VIDEOS_DIR, fileName);
    const aiPath = path.join(AI_SOURCE_VIDEOS_DIR, fileName);
    const filePath = fs.existsSync(pubPath) ? pubPath : fs.existsSync(sciPath) ? sciPath : aiPath;
    assert.ok(fs.existsSync(filePath), `Missing MP4: ${fileName}`);
    assert.equal(VIDEO_SIZES[fileName], fs.statSync(filePath).size);
    const expectedEtag = `"${sha256File(filePath).slice(0, 16)}"`;
    assert.equal(VIDEO_ETAGS[fileName], expectedEtag);
    assert.equal(isStrongEtag(VIDEO_ETAGS[fileName]), true);
  }
});

test('wrangler.toml, _routes.json, and Worker source meet least-privilege security posture', () => {
  assert.ok(fs.existsSync(WRANGLER_TOML), 'Missing wrangler.toml');
  const toml = fs.readFileSync(WRANGLER_TOML, 'utf8');
  assert.match(toml, /name\s*=\s*"denalex-computational-science"/);
  assert.match(toml, /pages_build_output_dir\s*=\s*"dist"/);
  assert.match(toml, /binding\s*=\s*"VIDEOS_BUCKET"/);
  assert.match(toml, /bucket_name\s*=\s*"denalex-research-videos"/);
  assert.ok(!/account_id|api_token|secret|password|kv_namespaces|d1_databases/i.test(toml));

  assert.ok(fs.existsSync(PUBLIC_ROUTES_JSON), 'Missing public/_routes.json');
  const routes = JSON.parse(fs.readFileSync(PUBLIC_ROUTES_JSON, 'utf8'));
  assert.deepEqual(routes, {
    version: 1,
    include: ['/videos/*.mp4', '/papers/DualFast_EfficientLearning_v1.pdf'],
    exclude: [],
  });

  const workerSrc = fs.readFileSync(WORKER_SRC, 'utf8');
  assert.ok(!/\.put\s*\(|\.delete\s*\(|\.list\s*\(/i.test(workerSrc), 'Worker must be strictly read-only');
  assert.ok(
    !/Access-Control-Allow-Credentials/i.test(workerSrc),
    'Worker must never emit Access-Control-Allow-Credentials',
  );
  assert.ok(workerSrc.includes("'X-Content-Type-Options': 'nosniff'"));
});

test('Security allowlist rejects unknown keys and path traversal with 404 and 0 R2/ASSETS calls', async () => {
  const invalidPaths = [
    '/videos/unknown_secret.mp4',
    '/videos/not_in_allowlist.mp4',
    '/videos/../secret.mp4',
    `/videos/nested/${ALLOWLISTED_FILE}`,
    `/videos/../videos/${ALLOWLISTED_FILE}`,
    `/videos/%2e%2e/${ALLOWLISTED_FILE}`,
    `/other/${ALLOWLISTED_FILE}`,
    `/videos//${ALLOWLISTED_FILE}`,
  ];

  for (const useR2 of [true, false]) {
    let bucketCalls = 0;
    let assetCalls = 0;
    const env = {
      ASSETS: {
        async fetch() {
          assetCalls += 1;
          return new Response('should-not-run', { status: 200 });
        },
      },
      ...(useR2
        ? {
            VIDEOS_BUCKET: {
              async head() {
                bucketCalls += 1;
                return null;
              },
              async get() {
                bucketCalls += 1;
                return null;
              },
            },
          }
        : {}),
    };

    for (const badPath of invalidPaths) {
      for (const method of ['GET', 'HEAD']) {
        const res = await onRequest({
          request: { url: `${ORIGIN}${badPath}`, method, headers: new Headers() },
          env,
          async next() {
            throw new Error(`next() must not be called for ${badPath}`);
          },
        });
        assert.equal(res.status, 404, `Expected 404 for ${method} ${badPath} (useR2=${useR2})`);
        assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
        assert.equal(res.headers.get('access-control-allow-credentials'), null);
        assert.equal(res.headers.get('x-video-origin'), useR2 ? 'r2' : 'assets');
      }
    }

    assert.equal(bucketCalls, 0, 'Disallowed paths must never invoke VIDEOS_BUCKET');
    assert.equal(assetCalls, 0, 'Disallowed paths must never invoke ASSETS.fetch');
  }
});

test('parseByteRange handles RFC-9110 valid and invalid range specs', () => {
  assert.deepEqual(parseByteRange('bytes=0-1', 1000), { start: 0, end: 1 });
  assert.deepEqual(parseByteRange('BYTES=10-19', 1000), { start: 10, end: 19 });
  assert.deepEqual(parseByteRange('bytes=500-', 1000), { start: 500, end: 999 });
  assert.deepEqual(parseByteRange('bytes=-128', 1000), { start: 872, end: 999 });
  assert.deepEqual(parseByteRange('bytes=-5000', 1000), { start: 0, end: 999 });
  assert.deepEqual(parseByteRange('bytes=900-99999', 1000), { start: 900, end: 999 });

  assert.equal(parseByteRange('bytes=-', 1000), null);
  assert.equal(parseByteRange('bytes=-0', 1000), null);
  assert.equal(parseByteRange('bytes=1000-1005', 1000), null);
  assert.equal(parseByteRange('bytes=500-400', 1000), null);
  assert.equal(parseByteRange('bytes=0-1, 4-5', 1000), null);
  assert.equal(parseByteRange('items=0-1', 1000), null);
  assert.equal(parseByteRange('bytes=abc-def', 1000), null);
});

test('RFC 9110 ETag validators distinguish weak If-None-Match from strong If-Range', () => {
  const strong = VIDEO_ETAGS[ALLOWLISTED_FILE];
  assert.equal(isStrongEtag(strong), true);
  assert.equal(isStrongEtag(`W/${strong}`), false);
  assert.equal(isStrongEtag('unquoted'), false);

  assert.equal(matchesIfNoneMatch(strong, strong), true);
  assert.equal(matchesIfNoneMatch(`W/${strong}`, strong), true);
  assert.equal(matchesIfNoneMatch(`"other", ${strong}`, strong), true);
  assert.equal(matchesIfNoneMatch('*', strong), true);
  assert.equal(matchesIfNoneMatch('"different"', strong), false);
  assert.equal(matchesIfNoneMatch(strong, null), false);

  assert.equal(matchesIfRange(strong, strong), true);
  assert.equal(matchesIfRange(`  ${strong}  `, strong), true);
  assert.equal(matchesIfRange(`W/${strong}`, strong), false);
  assert.equal(matchesIfRange(strong, `W/${strong}`), false);
  assert.equal(matchesIfRange('"old-etag"', strong), false);
  assert.equal(matchesIfRange('Wed, 21 Oct 2015 07:28:00 GMT', strong), false);
  assert.equal(matchesIfRange(strong, null), false);
});

test('R2 VIDEOS_BUCKET serves HEAD, If-None-Match 304, native range 206, If-Range 200/206, 416, and missing 404', async () => {
  const fileName = ALLOWLISTED_FILE;
  const knownSize = VIDEO_SIZES[fileName];
  const expectedEtag = VIDEO_ETAGS[fileName];
  const sha8 = expectedEtag.slice(1, 9);
  const smallR2File = 'thermorna_folding.mp4';

  const mock = makeMockR2Bucket({
    [fileName]: { size: knownSize, etag: 'r2md5', httpEtag: '"r2md5"' },
    [smallR2File]: { size: 64, etag: 'smallr2', httpEtag: '"smallr2"' },
  });

  const assetsMustNotRun = {
    async fetch() {
      throw new Error('ASSETS.fetch must not be called when VIDEOS_BUCKET is bound');
    },
  };
  const nextMustNotRun = async () => {
    throw new Error('next() should not be called for .mp4');
  };

  // 1. HEAD -> 200 with strong ETag, Vary: Range, CORP, nosniff, X-Video-Origin: r2, 0 R2 ops
  const headRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, { method: 'HEAD' }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(headRes.status, 200);
  assert.equal(headRes.headers.get('content-length'), String(knownSize));
  assert.equal(headRes.headers.get('etag'), expectedEtag);
  assert.equal(headRes.headers.get('vary'), null);
  assert.equal(headRes.headers.get('cross-origin-resource-policy'), 'cross-origin');
  assert.equal(headRes.headers.get('x-video-origin'), 'r2');
  assert.equal(headRes.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headRes.headers.get('cache-control'), 'public, max-age=86400, no-transform');
  assert.equal(headRes.headers.get('access-control-allow-credentials'), null);
  assert.equal(mock.calls.head.length, 1);

  // 2. Unconditional If-None-Match (no Range) -> 304 on GET & HEAD with 0 bucket.get calls
  for (const method of ['HEAD', 'GET']) {
    for (const inm of [expectedEtag, `W/${expectedEtag}`, `"stale", ${expectedEtag}`, '*']) {
      const inmRes = await onRequest({
        request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
          method,
          headers: { 'If-None-Match': inm },
        }),
        env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
        next: nextMustNotRun,
      });
      assert.equal(inmRes.status, 304);
      assert.equal(inmRes.headers.get('etag'), expectedEtag);
      assert.equal(inmRes.headers.get('vary'), null);
      assert.equal(inmRes.headers.get('cross-origin-resource-policy'), 'cross-origin');
      assert.equal(inmRes.headers.get('x-video-origin'), 'r2');
      assert.equal(inmRes.headers.get('x-content-type-options'), 'nosniff');
    }
  }
  assert.equal(mock.calls.get.length, 0);

  // 2b. iOS regression: Range + matching If-None-Match MUST return 206 (NEVER 304!)
  const rangeWithInmRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1', 'If-None-Match': expectedEtag },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(rangeWithInmRes.status, 206);
  assert.equal(rangeWithInmRes.headers.get('content-length'), '2');
  assert.equal(rangeWithInmRes.headers.get('content-range'), `bytes 0-1/${knownSize}`);
  assert.equal(rangeWithInmRes.headers.get('vary'), null);
  assert.equal(rangeWithInmRes.headers.get('cross-origin-resource-policy'), 'cross-origin');
  assert.deepEqual(new Uint8Array(await rangeWithInmRes.arrayBuffer()), expectedBytes(0, 1));

  // 2c. Same-origin AI video (IsoBit) is allowlisted and served natively from Hub R2 binding
  const isobitSize = VIDEO_SIZES[AI_ALLOWLISTED_FILE];
  const isobitMock = makeMockR2Bucket({
    [AI_ALLOWLISTED_FILE]: { size: isobitSize, etag: 'iso', httpEtag: '"iso"' },
  });
  const isobitRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${AI_ALLOWLISTED_FILE}?v=${VIDEO_ETAGS[AI_ALLOWLISTED_FILE].slice(1, 9)}`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1', 'If-None-Match': VIDEO_ETAGS[AI_ALLOWLISTED_FILE] },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: isobitMock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(isobitRes.status, 206);
  assert.equal(isobitRes.headers.get('content-range'), `bytes 0-1/${isobitSize}`);
  assert.equal(isobitRes.headers.get('content-length'), '2');
  assert.equal(isobitRes.headers.get('x-video-origin'), 'r2');
  assert.deepEqual(new Uint8Array(await isobitRes.arrayBuffer()), expectedBytes(0, 1));

  // 3. Small range (bytes=0-1) + open-end + suffix -> native R2 { range: { offset, length } }
  const probeRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1' },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(probeRes.status, 206);
  assert.equal(probeRes.headers.get('content-length'), '2');
  assert.equal(probeRes.headers.get('content-range'), `bytes 0-1/${knownSize}`);
  assert.equal(probeRes.headers.get('etag'), expectedEtag);
  assert.equal(probeRes.headers.get('x-video-origin'), 'r2');
  assert.equal(probeRes.headers.get('x-content-type-options'), 'nosniff');
  assert.deepEqual(new Uint8Array(await probeRes.arrayBuffer()), expectedBytes(0, 1));
  assert.deepEqual(mock.calls.get.at(-1), { key: fileName, options: { range: { offset: 0, length: 2 } } });

  const suffixRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
      method: 'GET',
      headers: { Range: 'bytes=-12' },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(suffixRes.status, 206);
  assert.equal(suffixRes.headers.get('content-length'), '12');
  assert.equal(suffixRes.headers.get('content-range'), `bytes ${knownSize - 12}-${knownSize - 1}/${knownSize}`);
  assert.deepEqual(new Uint8Array(await suffixRes.arrayBuffer()), expectedBytes(knownSize - 12, knownSize - 1));
  assert.deepEqual(mock.calls.get.at(-1), {
    key: fileName,
    options: { range: { offset: knownSize - 12, length: 12 } },
  });

  // 4. Large range (> 512 KiB) + matching If-Range -> native R2 direct body streaming (0 FixedLengthStream/waitUntil overhead)
  const fixedLengths = [];
  const prevFixed = globalThis.FixedLengthStream;
  globalThis.FixedLengthStream = class MockFixedLengthStream extends TransformStream {
    constructor(len) {
      super();
      fixedLengths.push(len);
    }
  };
  try {
    const waitPromises = [];
    const start = 10_000_000;
    const end = 10_700_000;
    const expectedLen = end - start + 1;
    const largeRes = await onRequest({
      request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
        method: 'GET',
        headers: { Range: `bytes=${start}-${end}`, 'If-Range': expectedEtag },
      }),
      env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
      next: nextMustNotRun,
      waitUntil(p) {
        waitPromises.push(p);
      },
    });
    assert.equal(largeRes.status, 206);
    assert.equal(largeRes.headers.get('content-length'), String(expectedLen));
    assert.equal(largeRes.headers.get('content-range'), `bytes ${start}-${end}/${knownSize}`);
    assert.equal(largeRes.headers.get('vary'), null);
    assert.equal(largeRes.headers.get('cross-origin-resource-policy'), 'cross-origin');
    assert.equal(largeRes.headers.get('x-video-origin'), 'r2');
    assert.deepEqual(mock.calls.get.at(-1), {
      key: fileName,
      options: { range: { offset: start, length: expectedLen } },
    });
    assert.equal(waitPromises.length, 0);
    const largeBody = new Uint8Array(await largeRes.arrayBuffer());
    assert.equal(largeBody.byteLength, expectedLen);
    assert.deepEqual(largeBody.subarray(0, 32), expectedBytes(start, start + 31));
    assert.deepEqual(largeBody.subarray(expectedLen - 32), expectedBytes(end - 31, end));

    // 5. If-Range mismatch / weak W/ -> ignores Range, serves full 200 directly via bucket.get(key)
    for (const badIfRange of ['"stale-etag"', `W/${VIDEO_ETAGS[smallR2File]}`, 'Wed, 21 Oct 2015 07:28:00 GMT']) {
      const fullWait = [];
      const res200 = await onRequest({
        request: new Request(`${ORIGIN}/videos/${smallR2File}`, {
          method: 'GET',
          headers: { Range: 'bytes=10-19', 'If-Range': badIfRange },
        }),
        env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
        next: nextMustNotRun,
        waitUntil(p) {
          fullWait.push(p);
        },
      });
      assert.equal(res200.status, 200);
      assert.equal(res200.headers.get('content-length'), '64');
      assert.equal(res200.headers.get('content-range'), null);
      assert.equal(res200.headers.get('etag'), VIDEO_ETAGS[smallR2File]);
      assert.equal(res200.headers.get('x-video-origin'), 'r2');
      assert.deepEqual(mock.calls.get.at(-1), { key: smallR2File, options: undefined });
      assert.equal(fullWait.length, 0);
      assert.deepEqual(new Uint8Array(await res200.arrayBuffer()), expectedBytes(0, 63));
    }

    assert.deepEqual(fixedLengths, []);
  } finally {
    if (prevFixed === undefined) {
      delete globalThis.FixedLengthStream;
    } else {
      globalThis.FixedLengthStream = prevFixed;
    }
  }

  // 6. Out-of-range -> 416 without calling bucket.get
  const getCountBefore416 = mock.calls.get.length;
  const res416 = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}`, {
      method: 'GET',
      headers: { Range: `bytes=${knownSize}-` },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(res416.status, 416);
  assert.equal(res416.headers.get('content-range'), `bytes */${knownSize}`);
  assert.equal(res416.headers.get('x-video-origin'), 'r2');
  assert.equal(mock.calls.get.length, getCountBefore416);

  // 7. Allowlisted file missing from R2 object store -> 404
  const resMissingObj = await onRequest({
    request: new Request(`${ORIGIN}/videos/qldpc_quantum_codes.mp4`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1' },
    }),
    env: { ASSETS: assetsMustNotRun, VIDEOS_BUCKET: mock.bucket },
    next: nextMustNotRun,
  });
  assert.equal(resMissingObj.status, 404);
  assert.equal(resMissingObj.headers.get('x-video-origin'), 'r2');
});

test('ASSETS fallback serves HEAD, 304, bytes=0-1, If-Range 200/206, large FixedLengthStream, 416, and HTML 404', async () => {
  const fileName = ALLOWLISTED_FILE;
  const knownSize = VIDEO_SIZES[fileName];
  const expectedEtag = VIDEO_ETAGS[fileName];
  const sha8 = expectedEtag.slice(1, 9);

  // 1. HEAD with 0 ASSETS.fetch calls
  let headFetches = 0;
  const headRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, { method: 'HEAD' }),
    env: {
      ASSETS: {
        async fetch() {
          headFetches += 1;
          return new Response(null, { status: 500 });
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(headRes.status, 200);
  assert.equal(headRes.headers.get('content-length'), String(knownSize));
  assert.equal(headRes.headers.get('etag'), expectedEtag);
  assert.equal(headRes.headers.get('x-video-origin'), 'assets');
  assert.equal(headRes.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headFetches, 0);

  // 2. If-None-Match -> 304 with 0 ASSETS.fetch calls
  const inmRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}`, {
      method: 'GET',
      headers: { 'If-None-Match': expectedEtag },
    }),
    env: {
      ASSETS: {
        async fetch() {
          throw new Error('ASSETS.fetch should not run on 304');
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(inmRes.status, 304);
  assert.equal(inmRes.headers.get('etag'), expectedEtag);
  assert.equal(inmRes.headers.get('x-video-origin'), 'assets');

  // 3. GET bytes=0-1 -> Uint8Array 2 bytes, cancels upstream early, strips ?v=
  const tracker = { chunksPulled: 0, cancelled: false };
  const fetchedUrls = [];
  const res206 = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}?v=${sha8}`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1' },
    }),
    env: {
      ASSETS: {
        async fetch(req) {
          fetchedUrls.push(req instanceof Request ? req.url : String(req));
          return new Response(makeChunkedStream(1000, 16, tracker), { status: 200 });
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(res206.status, 206);
  assert.equal(res206.headers.get('content-range'), `bytes 0-1/${knownSize}`);
  assert.equal(res206.headers.get('content-length'), '2');
  assert.equal(res206.headers.get('etag'), expectedEtag);
  assert.equal(res206.headers.get('x-video-origin'), 'assets');
  assert.equal(res206.headers.get('x-content-type-options'), 'nosniff');
  assert.deepEqual(new Uint8Array(await res206.arrayBuffer()), expectedBytes(0, 1));
  assert.equal(tracker.chunksPulled, 1);
  assert.equal(tracker.cancelled, true);
  assert.deepEqual(fetchedUrls, [`${ORIGIN}/videos/${fileName}`]);

  // 4. Mismatched If-Range -> 200 full file
  const irRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}`, {
      method: 'GET',
      headers: { Range: 'bytes=0-1', 'If-Range': '"stale-old-etag"' },
    }),
    env: {
      ASSETS: {
        async fetch() {
          return new Response(makeChunkedStream(48, 16, { chunksPulled: 0, cancelled: false }), {
            status: 200,
          });
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(irRes.status, 200);
  assert.equal(irRes.headers.get('content-range'), null);
  assert.equal(irRes.headers.get('x-video-origin'), 'assets');
  assert.deepEqual(new Uint8Array(await irRes.arrayBuffer()), expectedBytes(0, 47));

  // 5. Large >256 KiB slice -> single-hop FixedLengthStream + waitUntil + client abort
  const start = 1024;
  const end = SMALL_RANGE_BUFFER_LIMIT + 4095;
  const expectedLen = end - start + 1;
  const fixedLengths = [];
  const prevFixed = globalThis.FixedLengthStream;
  globalThis.FixedLengthStream = class MockFixedLengthStream extends TransformStream {
    constructor(len) {
      super();
      fixedLengths.push(len);
    }
  };
  try {
    const lgTracker = { chunksPulled: 0, cancelled: false };
    const waitPromises = [];
    const lgRes = await onRequest({
      request: new Request(`${ORIGIN}/videos/${fileName}`, {
        method: 'GET',
        headers: { Range: `bytes=${start}-${end}` },
      }),
      env: {
        ASSETS: {
          async fetch() {
            return new Response(makeChunkedStream(end + 2048, 65536, lgTracker), { status: 200 });
          },
        },
      },
      async next() {
        throw new Error('next() should not be called');
      },
      waitUntil(p) {
        waitPromises.push(p);
      },
    });
    assert.equal(lgRes.status, 206);
    assert.equal(lgRes.headers.get('content-length'), String(expectedLen));
    assert.equal(waitPromises.length, 1);
    const body = new Uint8Array(await lgRes.arrayBuffer());
    await Promise.all(waitPromises);
    assert.equal(body.byteLength, expectedLen);
    assert.deepEqual(body.subarray(0, 32), expectedBytes(start, start + 31));
    assert.deepEqual(body.subarray(expectedLen - 32), expectedBytes(end - 31, end));
    assert.equal(lgTracker.cancelled, true);

    // Client mid-stream abort
    const abortTracker = { chunksPulled: 0, cancelled: false };
    const abortPromises = [];
    const abortRes = await onRequest({
      request: new Request(`${ORIGIN}/videos/${fileName}`, {
        method: 'GET',
        headers: { Range: `bytes=${start}-${end}` },
      }),
      env: {
        ASSETS: {
          async fetch() {
            return new Response(makeChunkedStream(end + 2048, 16384, abortTracker), { status: 200 });
          },
        },
      },
      async next() {
        throw new Error('next() should not be called');
      },
      waitUntil(p) {
        abortPromises.push(p);
      },
    });
    const reader = abortRes.body.getReader();
    assert.equal((await reader.read()).done, false);
    await reader.cancel('applecoremedia-abort');
    await Promise.all(abortPromises);
    assert.equal(abortTracker.cancelled, true);
    assert.deepEqual(fixedLengths, [expectedLen, expectedLen]);
  } finally {
    if (prevFixed === undefined) {
      delete globalThis.FixedLengthStream;
    } else {
      globalThis.FixedLengthStream = prevFixed;
    }
  }

  // 6. Out-of-range -> 416 + upstream cancel
  const badTracker = { chunksPulled: 0, cancelled: false };
  const res416 = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}`, {
      method: 'GET',
      headers: { Range: `bytes=${knownSize}-` },
    }),
    env: {
      ASSETS: {
        async fetch() {
          return new Response(makeChunkedStream(100, 10, badTracker), { status: 200 });
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(res416.status, 416);
  assert.equal(res416.headers.get('content-range'), `bytes */${knownSize}`);
  assert.equal(badTracker.cancelled, true);

  // 7. HTML SPA fallback from ASSETS.fetch -> 404 + upstream cancel
  const htmlTracker = { chunksPulled: 0, cancelled: false };
  const htmlRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${fileName}`, { method: 'GET' }),
    env: {
      ASSETS: {
        async fetch() {
          return new Response(makeChunkedStream(128, 64, htmlTracker), {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(htmlRes.status, 404);
  assert.equal(htmlTracker.cancelled, true);
});

test('createRangeSliceStream slices mid-stream ranges and cancels upstream on disconnect', async () => {
  const midTracker = { chunksPulled: 0, cancelled: false };
  const sliced = createRangeSliceStream(makeChunkedStream(100, 5, midTracker), 7, 18);
  assert.deepEqual(new Uint8Array(await new Response(sliced).arrayBuffer()), expectedBytes(7, 18));
  assert.equal(midTracker.chunksPulled, 4);
  assert.equal(midTracker.cancelled, true);

  const discTracker = { chunksPulled: 0, cancelled: false };
  const stream = createRangeSliceStream(makeChunkedStream(1000, 10, discTracker), 0, 999);
  const reader = stream.getReader();
  const first = await reader.read();
  assert.equal(first.done, false);
  assert.equal(first.value?.byteLength, 10);
  await reader.cancel('client-disconnect');
  assert.equal(discTracker.cancelled, true);
});

test('OPTIONS returns 204 CORS preflight and write methods return 405 with 0 upstream calls', async () => {
  const optRes = await onRequest({
    request: new Request(`${ORIGIN}/videos/${ALLOWLISTED_FILE}`, { method: 'OPTIONS' }),
    env: {
      ASSETS: {
        async fetch() {
          throw new Error('ASSETS.fetch should not be called for OPTIONS');
        },
      },
    },
    async next() {
      throw new Error('next() should not be called');
    },
  });
  assert.equal(optRes.status, 204);
  assert.equal(optRes.headers.get('access-control-allow-origin'), '*');
  assert.equal(optRes.headers.get('access-control-allow-methods'), 'GET, HEAD, OPTIONS');
  assert.equal(optRes.headers.get('access-control-allow-headers'), 'Range, If-Range, If-None-Match');
  assert.equal(
    optRes.headers.get('access-control-expose-headers'),
    'Content-Range, Content-Length, Accept-Ranges, ETag',
  );
  assert.equal(optRes.headers.get('access-control-allow-credentials'), null);
  assert.equal(optRes.headers.get('access-control-max-age'), '86400');

  for (const method of ['POST', 'PUT', 'DELETE', 'PATCH']) {
    const res = await onRequest({
      request: new Request(`${ORIGIN}/videos/${ALLOWLISTED_FILE}`, { method }),
      env: {
        ASSETS: {
          async fetch() {
            throw new Error(`ASSETS.fetch must not run for ${method}`);
          },
        },
        VIDEOS_BUCKET: {
          async head() {
            throw new Error(`VIDEOS_BUCKET.head must not run for ${method}`);
          },
          async get() {
            throw new Error(`VIDEOS_BUCKET.get must not run for ${method}`);
          },
        },
      },
      async next() {
        throw new Error('next() should not be called');
      },
    });
    assert.equal(res.status, 405, `Expected 405 for ${method}`);
    assert.equal(res.headers.get('allow'), 'GET, HEAD, OPTIONS');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  }
});

test('Non-.mp4 assets (.jpg, .vtt) pass through immediately to context.next()', async () => {
  for (const ext of ['jpg', 'vtt']) {
    let nextCalls = 0;
    const res = await onRequest({
      request: new Request(`${ORIGIN}/videos/thermoab_antibodies.${ext}`),
      env: {
        ASSETS: {
          async fetch() {
            throw new Error('ASSETS.fetch must not be called for non-.mp4');
          },
        },
      },
      async next() {
        nextCalls += 1;
        return new Response('passthrough', { status: 200 });
      },
    });
    assert.equal(nextCalls, 1);
    assert.equal(await res.text(), 'passthrough');
  }
});
