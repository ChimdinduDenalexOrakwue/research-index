import { useCallback, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CatalogSection } from './components/CatalogSection.tsx';
import { ConjecturesSection } from './components/ConjecturesSection.tsx';
import { DomainFilterMenu } from './components/DomainFilterMenu.tsx';
import { EfficientLearningSection } from './components/EfficientLearningSection.tsx';
import { FeaturedCard } from './components/FeaturedCard.tsx';
import { Footer } from './components/Footer.tsx';
import { HistoryScriptsSection } from './components/HistoryScriptsSection.tsx';
import { IconLink } from './components/IconLink.tsx';
import { OrcidIcon } from './components/Marks.tsx';
import { MetalKernelsSection } from './components/MetalKernelsSection.tsx';
import { PackagesBar } from './components/PackagesBar.tsx';
import { VideoLightbox, type LightboxVideo } from './components/VideoLightbox.tsx';
import {
  AUTHOR_LEGAL_NAME,
  AUTHOR_NAME,
  EXTERNAL_PROFILES,
  filterFeaturedProjects,
  type DomainId,
} from './data/projects.ts';

type ActiveNav = 'tools' | 'catalog';

export function App() {
  const [activeNav, setActiveNav] = useState<ActiveNav>('tools');
  const [featuredDomain, setFeaturedDomain] = useState<DomainId>('all');
  const [featuredSwitched, setFeaturedSwitched] = useState(false);
  const [catalogDomain, setCatalogDomain] = useState<DomainId>('all');
  const [activeVideo, setActiveVideo] = useState<LightboxVideo | null>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const visibleFeatured = filterFeaturedProjects(featuredDomain);

  const handleSelectFeaturedDomain = useCallback((domain: DomainId) => {
    setFeaturedDomain((prev) => {
      if (prev !== domain) {
        setFeaturedSwitched(true);
      }
      return domain;
    });
  }, []);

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
              handleSelectFeaturedDomain('all');
              setCatalogDomain('all');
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
              <IconLink
                href={EXTERNAL_PROFILES.github}
                label="GitHub"
                icon="github"
                variant="header"
              />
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
            <IconLink
              href={EXTERNAL_PROFILES.github}
              label="GitHub"
              icon="github"
              variant="header"
            />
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
                Interactive physics models, checked math proofs, Apple Silicon GPU kernels, and
                open code across biology, materials, quantum error correction, and machine learning.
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
              <DomainFilterMenu
                activeDomain={featuredDomain}
                onSelectDomain={handleSelectFeaturedDomain}
                ariaLabel="Filter featured projects by research domain"
                dataScope="featured"
              />
            </div>

            <div
              key={featuredDomain}
              className={featuredSwitched ? 'featured-grid filter-crossfade' : 'featured-grid'}
            >
              {visibleFeatured.map((project) => (
                <FeaturedCard
                  key={project.id}
                  project={project}
                  onPlayVideo={handleOpenVideo}
                />
              ))}
            </div>
          </div>
        </section>

        <EfficientLearningSection onPlayVideo={handleOpenVideo} />

        <MetalKernelsSection onPlayVideo={handleOpenVideo} />

        <CatalogSection
          activeDomain={catalogDomain}
          onSelectDomain={setCatalogDomain}
          onPlayVideo={handleOpenVideo}
        />

        <HistoryScriptsSection onPlayVideo={handleOpenVideo} />

        <ConjecturesSection />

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
