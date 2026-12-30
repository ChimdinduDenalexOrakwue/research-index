import { useCallback, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CatalogSection } from './components/CatalogSection.tsx';
import { ConjecturesSection } from './components/ConjecturesSection.tsx';
import { EfficientLearningSection } from './components/EfficientLearningSection.tsx';
import { FeaturedCard } from './components/FeaturedCard.tsx';
import { Footer } from './components/Footer.tsx';
import { HistoryScriptsSection } from './components/HistoryScriptsSection.tsx';
import { GitHubIcon, OrcidIcon } from './components/Marks.tsx';
import { PackagesBar } from './components/PackagesBar.tsx';
import { ProjectSwitcher } from './components/ProjectSwitcher.tsx';
import { TechnicalNotesDrawer } from './components/TechnicalNotesDrawer.tsx';
import { VideoLightbox, type LightboxVideo } from './components/VideoLightbox.tsx';
import {
  AI_EXPLORER_URL,
  AUTHOR_LEGAL_NAME,
  AUTHOR_NAME,
  EXTERNAL_PROFILES,
  FEATURED_PROJECTS,
  type DomainId,
} from './data/projects.ts';

type ActiveNav = 'tools' | 'efficient-ai' | 'catalog' | 'conjectures' | 'code';

export function App() {
  const [activeNav, setActiveNav] = useState<ActiveNav>('tools');
  const [activeDomain, setActiveDomain] = useState<DomainId>('all');
  const [activeVideo, setActiveVideo] = useState<LightboxVideo | null>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const handleOpenVideo = useCallback((video: LightboxVideo) => {
    flushSync(() => {
      setActiveVideo(video);
    });
    const el = lightboxVideoRef.current;
    if (el) {
      el.playsInline = true;
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', 'true');
      el.play().catch(() => {});
    }
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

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
                href="#efficient-ai"
                className={`nav-link${activeNav === 'efficient-ai' ? ' active' : ''}`}
                onClick={() => setActiveNav('efficient-ai')}
              >
                Efficient AI
              </a>
              <a
                href="#catalog"
                className={`nav-link${activeNav === 'catalog' ? ' active' : ''}`}
                onClick={() => setActiveNav('catalog')}
              >
                Catalog
              </a>
              <a
                href="#conjectures"
                className={`nav-link${activeNav === 'conjectures' ? ' active' : ''}`}
                onClick={() => setActiveNav('conjectures')}
              >
                Biology Checks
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
              <ProjectSwitcher currentId="hub" />
              <a
                href={AI_EXPLORER_URL}
                target="_blank"
                rel="noreferrer"
                className="header-ext-link header-ai-link"
              >
                <span>AI Explorer ↗</span>
              </a>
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
            <ProjectSwitcher currentId="hub" compact />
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
                Open science, proofs, and live tools
              </h1>
              <p className="hero-subtitle">
                Interactive physics models, checked math proofs, and open code across biology,
                materials, quantum error correction, and machine learning.
              </p>
            </div>
          </div>
        </section>

        <section id="tools" className="featured-section" aria-labelledby="featured-heading">
          <div className="container">
            <div className="section-head-row">
              <div className="section-head-copy">
                <h2 id="featured-heading" className="section-title">
                  Featured
                </h2>
              </div>
            </div>

            <div className="featured-grid">
              {FEATURED_PROJECTS.map((project) => (
                <FeaturedCard
                  key={project.id}
                  project={project}
                  activeDomain={activeDomain}
                  onPlayVideo={handleOpenVideo}
                />
              ))}
            </div>
          </div>
        </section>

        <EfficientLearningSection activeDomain={activeDomain} onPlayVideo={handleOpenVideo} />

        <CatalogSection
          activeDomain={activeDomain}
          onSelectDomain={setActiveDomain}
          onPlayVideo={handleOpenVideo}
        />

        <HistoryScriptsSection onPlayVideo={handleOpenVideo} />

        <ConjecturesSection />

        <TechnicalNotesDrawer />

        <PackagesBar />
      </main>

      <Footer />

      <VideoLightbox
        video={activeVideo}
        onClose={handleCloseVideo}
        videoRef={lightboxVideoRef}
      />
    </div>
  );
}

export default App;
