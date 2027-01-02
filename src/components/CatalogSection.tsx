import { useState } from 'react';
import {
  filterCatalogProjects,
  projectToLightboxVideo,
  type DomainId,
} from '../data/projects.ts';
import { DomainFilterMenu } from './DomainFilterMenu.tsx';
import { IconLink } from './IconLink.tsx';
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
  const [prevDomain, setPrevDomain] = useState<DomainId>(activeDomain);
  const [hasSwitched, setHasSwitched] = useState(false);

  if (prevDomain !== activeDomain) {
    setPrevDomain(activeDomain);
    setHasSwitched(true);
  }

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

          <DomainFilterMenu
            activeDomain={activeDomain}
            onSelectDomain={onSelectDomain}
            ariaLabel="Filter catalog projects by research domain"
            dataScope="catalog"
          />
        </div>

        <div className="catalog-plate" aria-label="Research catalog entries">
          <div
            key={activeDomain}
            className={hasSwitched ? 'catalog-rows filter-crossfade' : 'catalog-rows'}
          >
            {visibleRows.map((project) => {
              const liveLink = project.links.find((l) => l.kind === 'live');
              const archiveLink = project.links.find((l) => l.kind === 'archive');
              const docLink =
                project.links.find((l) => l.kind === 'paper') ??
                project.links.find((l) => l.kind === 'release');
              const githubLink = project.links.find((l) => l.kind === 'github');

              return (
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

                  <div
                    className={`catalog-tool-cell${
                      !liveLink && archiveLink ? ' catalog-tool-cell-archive' : ''
                    }`}
                  >
                    {liveLink ? (
                      <a
                        href={liveLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="catalog-open-btn"
                        aria-label={`Open ${project.title}`}
                      >
                        Open ↗
                      </a>
                    ) : archiveLink ? (
                      <IconLink
                        href={archiveLink.href}
                        label={archiveLink.label}
                        icon="archive"
                        variant="card"
                      />
                    ) : null}
                  </div>

                  <div className="catalog-links">
                    <div className="card-icon-actions">
                      {docLink && (
                        <IconLink
                          href={docLink.href}
                          label={docLink.label}
                          icon="paper"
                          variant="card"
                        />
                      )}
                      {githubLink && (
                        <IconLink
                          href={githubLink.href}
                          label="GitHub"
                          icon="github"
                          variant="card"
                        />
                      )}
                      <InfoTooltip
                        spec={project.popover}
                        ariaLabel={`Technical details for ${project.title}`}
                        align="right"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
