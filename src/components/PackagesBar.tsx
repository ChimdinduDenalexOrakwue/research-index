import { useState, type ReactNode } from 'react';
import { InfoTooltip } from './InfoTooltip.tsx';
import { CheckIcon, ClipboardIcon } from './Marks.tsx';

type PkgManager = 'uv' | 'pip';

interface InstallOption {
  id: PkgManager;
  label: string;
  raw: string;
  render: () => ReactNode;
}

const INSTALL_OPTIONS: readonly InstallOption[] = [
  {
    id: 'uv',
    label: 'uv',
    raw: 'uv add thermoab thermorna thermoidp solid-electrolytes openadmet-physics',
    render: () => (
      <>
        uv add <span className="tok-str">thermoab</span> <span className="tok-str">thermorna</span>{' '}
        <span className="tok-str">thermoidp</span> <span className="tok-str">solid-electrolytes</span>{' '}
        <span className="tok-str">openadmet-physics</span>
      </>
    ),
  },
  {
    id: 'pip',
    label: 'pip',
    raw: 'pip install thermoab thermorna thermoidp solid-electrolytes openadmet-physics',
    render: () => (
      <>
        pip install <span className="tok-str">thermoab</span>{' '}
        <span className="tok-str">thermorna</span> <span className="tok-str">thermoidp</span>{' '}
        <span className="tok-str">solid-electrolytes</span>{' '}
        <span className="tok-str">openadmet-physics</span>
      </>
    ),
  },
];

const PACKAGES_POPOVER = {
  header: 'OPEN-SOURCE PACKAGES · PYPI & RUST',
  body: 'Published on PyPI with ready-to-run native wheels for Linux, macOS, and Windows (no Rust compiler needed): thermoab, thermorna (+ thermorna-rs), thermoidp (+ thermoidp-rs), solid-electrolytes, and openadmet-physics.',
  metaLabel: 'Packages',
  metaValue: '7 live PyPI & Rust distributions',
};

export function PackagesBar() {
  const [pkgManager, setPkgManager] = useState<PkgManager>('uv');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const active = INSTALL_OPTIONS.find((opt) => opt.id === pkgManager) ?? INSTALL_OPTIONS[0];

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(active.raw);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      window.setTimeout(() => setCopyFailed(false), 2000);
    }
  };

  return (
    <section id="code" className="packages-section" aria-labelledby="packages-heading">
      <div className="container">
        <div className="packages-grid">
          <div className="packages-copy">
            <h2 id="packages-heading" className="section-title">
              Run locally
            </h2>
          </div>

          <div className="terminal-box">
            <div className="terminal-chrome">
              <div className="terminal-chrome-left">
                <span className="terminal-markers" aria-hidden="true">
                  <span className="terminal-sq" />
                  <span className="terminal-sq" />
                  <span className="terminal-sq" />
                </span>
                <span className="terminal-title mono">terminal</span>
                <InfoTooltip
                  darkSurface
                  spec={PACKAGES_POPOVER}
                  ariaLabel="Published Python and Rust packages"
                  align="left"
                />
              </div>

              <div className="terminal-switcher" role="tablist" aria-label="Package installer">
                {INSTALL_OPTIONS.map((opt) => {
                  const isActive = pkgManager === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`terminal-switch-tab mono${isActive ? ' active' : ''}`}
                      onClick={() => setPkgManager(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="terminal-row" role="tabpanel" aria-label={`${active.label} install command`}>
              <code className="terminal-cmd mono">
                <span className="tok-kw">$ </span>
                {active.render()}
              </code>
              <button
                type="button"
                className="term-copy-btn"
                aria-label={copyFailed ? 'Copy failed' : 'Copy install command'}
                title={copyFailed ? 'Copy failed' : copied ? 'Copied' : 'Copy'}
                onClick={handleCopy}
              >
                {copyFailed ? (
                  <span className="mono" style={{ fontSize: 11 }}>Copy failed</span>
                ) : copied ? (
                  <CheckIcon />
                ) : (
                  <ClipboardIcon />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
