import {
  DOMAIN_TABS,
  filterCatalogProjects,
  projectToLightboxVideo,
  type DomainId,
} from '../data/projects.ts';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ProjectMark } from './Marks.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface CatalogSectionProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
  onPlayVideo: (video: LightboxVideo) => void;
}

export function CatalogSection({
  activeDomain,
  onSelectDomain,
  onPlayVideo,
}: CatalogSectionProps) {
  const visibleRows = filterCatalogProjects(activeDomain);

  return (
    <section id="catalog" className="catalog-section" aria-labelledby="catalog-heading">
      <div className="container">
        <div className="catalog-top-row">
          <div className="section-head-copy">
            <h2 id="catalog-heading" className="section-title">
              Catalog
            </h2>
          </div>

          <div className="filter-track" role="tablist" aria-label="Filter projects by research domain">
            {DOMAIN_TABS.map((tab) => {
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-domain-tab={tab.id}
                  className={`filter-tab${isActive ? ' active' : ''}`}
                  onClick={() => onSelectDomain(tab.id)}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="catalog-plate" role="tabpanel" aria-label="Research catalog entries">
          <div className="catalog-col-header mono" aria-hidden="true">
            <span>PROJECT</span>
            <span>VIDEO</span>
            <span>FOCUS</span>
            <span className="col-right">LINKS</span>
          </div>

          <div className="catalog-rows">
            {visibleRows.map((project) => (
              <article
                key={project.id}
                className="catalog-row"
                data-catalog-id={project.id}
                data-domain={project.domain}
              >
                <div className="catalog-main">
                  <div className="catalog-title-row">
                    <div className="catalog-title-lead">
                      {project.mark && (
                        <ProjectMark mark={project.mark} size={18} className="catalog-inline-mark" />
                      )}
                      <h3 className="catalog-title">{project.title}</h3>
                    </div>
                    <div className="catalog-tag-cluster">
                      {project.shortLabel && (
                        <span className="short-label-tag mono">{project.shortLabel}</span>
                      )}
                      <span className={`domain-tag domain-tag-${project.domain} mono`}>
                        {project.domainLabel}
                      </span>
                      {project.statusBadge === 'Partial' && (
                        <span className="status-tag status-tag-partial mono">In progress</span>
                      )}
                    </div>
                  </div>
                  <p className="catalog-summary">{project.summary}</p>
                </div>

                <div className="catalog-video-cell">
                  {project.video ? (
                    <button
                      type="button"
                      className={`catalog-video-btn catalog-video-${project.domain}`}
                      onClick={() => {
                        const lb = projectToLightboxVideo(project);
                        if (lb) onPlayVideo(lb);
                      }}
                      aria-label={`Play ${project.title} video (${project.video.duration}): ${project.video.title}`}
                      data-video-play={project.id}
                      data-catalog-video-play={project.id}
                    >
                      <span className="catalog-video-thumb">
                        <img
                          src={project.video.posterSrc}
                          alt={project.video.posterAlt}
                          width={1280}
                          height={720}
                          decoding="async"
                          className="catalog-video-thumb-img"
                        />
                        <span className="catalog-video-thumb-play" aria-hidden="true">
                          <svg width="9" height="9" viewBox="0 0 16 16" fill="none">
                            <path d="M4.5 2.5L13.5 8L4.5 13.5V2.5Z" fill="currentColor" />
                          </svg>
                        </span>
                      </span>
                      <span className="catalog-video-dur mono" aria-hidden="true">
                        {project.video.duration}
                      </span>
                    </button>
                  ) : (
                    <a href="#efficient-ai" className="catalog-video-jump mono">
                      Videos ↑
                    </a>
                  )}
                </div>

                <div className="catalog-metric-cell">
                  <span
                    className={`catalog-metric mono ${
                      project.statusBadge === 'Partial'
                        ? 'metric-accent-partial'
                        : `metric-accent-${project.domain}`
                    }`}
                  >
                    {project.focusLabel}
                  </span>
                  <InfoTooltip
                    icon="question"
                    spec={project.popover}
                    ariaLabel={`Technical details for ${project.title}`}
                    align="right"
                  />
                </div>

                <div className="catalog-links">
                  {project.links.map((link) => {
                    const isAnchor = link.href.startsWith('#');
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isAnchor ? undefined : '_blank'}
                        rel={isAnchor ? undefined : 'noreferrer'}
                        className={
                          link.kind === 'live'
                            ? `catalog-live-link catalog-live-${project.domain}`
                            : 'quiet-link'
                        }
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
