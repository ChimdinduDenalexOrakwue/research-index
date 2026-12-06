import { useState } from 'react';
import { CatalogSection } from './components/CatalogSection.tsx';
import { FlagshipCard } from './components/FlagshipCard.tsx';
import { Footer } from './components/Footer.tsx';
import { InfoTooltip } from './components/InfoTooltip.tsx';
import { GitHubIcon, OrcidIcon } from './components/Marks.tsx';
import { PackagesBar } from './components/PackagesBar.tsx';
import { TechnicalNotesDrawer } from './components/TechnicalNotesDrawer.tsx';
import {
  AUTHOR_LEGAL_NAME,
  AUTHOR_NAME,
  EXTERNAL_PROFILES,
  FLAGSHIP_PROJECTS,
  HERO_STATS,
  type DomainId,
} from './data/projects.ts';

type ActiveNav = 'tools' | 'catalog' | 'code';

export function App() {
  const [activeNav, setActiveNav] = useState<ActiveNav>('tools');
  const [activeDomain, setActiveDomain] = useState<DomainId>('all');

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            className="wordmark"
            onClick={() => {
              setActiveNav('tools');
              setActiveDomain('all');
            }}
          >
            {AUTHOR_NAME}
          </a>

          <div className="header-desktop-right">
            <nav className="nav-links" aria-label="Primary navigation">
              <a
                href="#tools"
                className={`nav-link${activeNav === 'tools' ? ' active' : ''}`}
                onClick={() => setActiveNav('tools')}
              >
                Featured
              </a>
              <a
                href="#catalog"
                className={`nav-link${activeNav === 'catalog' ? ' active' : ''}`}
                onClick={() => setActiveNav('catalog')}
              >
                Catalog
              </a>
              <a
                href="#code"
                className={`nav-link${activeNav === 'code' ? ' active' : ''}`}
                onClick={() => setActiveNav('code')}
              >
                Code
              </a>
            </nav>

            <span className="header-vrule" aria-hidden="true" />

            <div className="header-profiles">
              <a
                href={EXTERNAL_PROFILES.orcid}
                target="_blank"
                rel="noreferrer"
                className="header-ext-link"
                title={`ORCID — ${AUTHOR_LEGAL_NAME}`}
              >
                <OrcidIcon />
                <span>ORCID</span>
              </a>
              <a
                href={EXTERNAL_PROFILES.github}
                target="_blank"
                rel="noreferrer"
                className="header-ext-link"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="header-mobile-right">
            <a
              href={EXTERNAL_PROFILES.orcid}
              target="_blank"
              rel="noreferrer"
              className="mobile-ext-link"
              title={`ORCID — ${AUTHOR_LEGAL_NAME}`}
            >
              ORCID
            </a>
            <a
              href={EXTERNAL_PROFILES.github}
              target="_blank"
              rel="noreferrer"
              className="mobile-ext-icon"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container">
            <div className="hero-copy">
              <h1 className="hero-title">
                Physics, formal proofs, and live tools
              </h1>
              <p className="hero-subtitle">
                11 open projects in biology, quantum codes, materials, and math.
              </p>
            </div>

            <div className="stat-strip" aria-label="Research portfolio summary">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="stat-cell">
                  <span
                    className={`stat-value mono${stat.accent === 'pine' ? ' stat-accent-pine' : ''}`}
                  >
                    {stat.value}
                  </span>
                  <span className="stat-label-row">
                    <span className="stat-label desktop-only-inline">{stat.label}</span>
                    <span className="stat-label mobile-only-inline">
                      {stat.mobileLabel ?? stat.label}
                    </span>
                    {stat.popover && (
                      <InfoTooltip
                        spec={stat.popover}
                        ariaLabel="Verification and reproducibility standard"
                        align="right"
                      />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tools" className="flagship-section" aria-labelledby="flagship-heading">
          <div className="container">
            <div className="section-head-row">
              <div className="section-head-copy">
                <h2 id="flagship-heading" className="section-title">
                  Featured
                </h2>
              </div>
            </div>

            <div className="flagship-grid">
              {FLAGSHIP_PROJECTS.map((project) => (
                <FlagshipCard
                  key={project.id}
                  project={project}
                  activeDomain={activeDomain}
                />
              ))}
            </div>
          </div>
        </section>

        <CatalogSection activeDomain={activeDomain} onSelectDomain={setActiveDomain} />

        <TechnicalNotesDrawer />

        <PackagesBar />
      </main>

      <Footer />
    </div>
  );
}

export default App;
