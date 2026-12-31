import { useEffect, useState } from 'react';
import {
  BIOLOGY_CHECKS_SOURCE_POPOVER,
  VERDICT_TABS,
  filterConjectureStudies,
  type ConjectureStudy,
  type VerdictFilter,
} from '../data/conjectures.ts';
import { InfoTooltip } from './InfoTooltip.tsx';

export function ConjecturesSection() {
  const [activeFilter, setActiveFilter] = useState<VerdictFilter>('all');
  const [lightboxStudy, setLightboxStudy] = useState<ConjectureStudy | null>(null);

  const visibleStudies = filterConjectureStudies(activeFilter);

  useEffect(() => {
    if (!lightboxStudy) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxStudy(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxStudy]);

  return (
    <section
      id="conjectures"
      className="conjectures-section"
      aria-labelledby="conjectures-heading"
    >
      <div className="container">
        <div className="catalog-top-row">
          <div className="section-head-copy">
            <div className="section-title-inline">
              <h2 id="conjectures-heading" className="section-title">
                Biology Checks
              </h2>
              <InfoTooltip
                icon="question"
                spec={BIOLOGY_CHECKS_SOURCE_POPOVER}
                ariaLabel="Source and methods for independent biology checks"
                align="left"
              />
            </div>
            <p className="section-subnote">
              Nine active preprints plus three tool case studies. Two earlier studies were formally retracted after a code audit.
            </p>
          </div>

          <div
            className="filter-track"
            role="tablist"
            aria-label="Filter biology checks by result"
          >
            {VERDICT_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-conjecture-tab={tab.id}
                  className={`filter-tab${isActive ? ' active' : ''}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="conjecture-grid" role="tabpanel" aria-label="Independent biology checks">
          {visibleStudies.map((study) => {
            const primaryLink = study.links[0];
            const secondaryLinks = study.links.slice(1);
            return (
              <article
                key={study.id}
                className="conjecture-card"
                data-conjecture-id={study.id}
              >
                <button
                  type="button"
                  className="conjecture-thumb-btn"
                  onClick={() => setLightboxStudy(study)}
                  aria-label={`Inspect high-resolution chart for ${study.title}`}
                >
                  <img
                    src={study.thumbnailSrc}
                    alt={study.thumbnailAlt}
                    loading="lazy"
                    className="conjecture-thumb-img"
                  />
                  <span className="conjecture-thumb-pill mono">Zoom</span>
                </button>

                <div className="conjecture-body">
                  <div className="conjecture-head">
                    <span className="conjecture-topic mono">{study.topicLabel}</span>
                    <div className="conjecture-verdict-row">
                      {study.verdicts.map((v) => (
                        <span
                          key={v.key}
                          className={`verdict-tag verdict-tag-${v.tone} mono`}
                        >
                          {v.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="conjecture-title">{study.title}</h3>

                  <div className="metric-tray">
                    <span className={`metric-lead mono verdict-ink-${study.metricTone}`}>
                      {study.summaryNote}
                    </span>
                    <InfoTooltip
                      icon="question"
                      spec={study.popover}
                      ariaLabel={`Summary, method, and caveats for ${study.title}`}
                      align="right"
                    />
                  </div>

                  <div className="card-actions conjecture-actions">
                    {primaryLink && (
                      <a
                        href={primaryLink.href}
                        target="_blank"
                        rel="noreferrer"
                        className="quiet-link conjecture-primary-link"
                      >
                        {primaryLink.label}
                      </a>
                    )}
                    <div className="secondary-links">
                      {secondaryLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="quiet-link"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {lightboxStudy && (
        <div
          className="conjecture-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Chart preview: ${lightboxStudy.title}`}
          onClick={() => setLightboxStudy(null)}
        >
          <div
            className="conjecture-lightbox-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="conjecture-lightbox-head">
              <div className="conjecture-lightbox-title-wrap">
                <span className="conjecture-topic mono">{lightboxStudy.topicLabel}</span>
                <h3 className="conjecture-lightbox-title">{lightboxStudy.title}</h3>
              </div>
              <div className="conjecture-lightbox-actions">
                <a
                  href={lightboxStudy.fullFigureSrc}
                  target="_blank"
                  rel="noreferrer"
                  className="quiet-link"
                >
                  Open full PNG ↗
                </a>
                <button
                  type="button"
                  className="conjecture-lightbox-close mono"
                  onClick={() => setLightboxStudy(null)}
                  aria-label="Close chart preview"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
            <div className="conjecture-lightbox-img-wrap">
              <img
                src={lightboxStudy.fullFigureSrc}
                alt={lightboxStudy.thumbnailAlt}
                className="conjecture-lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
