import { useId, useState } from 'react';
import {
  METAL_KERNEL_PROJECTS,
  METAL_KERNEL_SCOPE_POPOVER,
  projectToLightboxVideo,
} from '../data/projects.ts';
import { DownloadButton } from './DownloadButton.tsx';
import { IconLink } from './IconLink.tsx';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ChevronDownIcon } from './Marks.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface MetalKernelsSectionProps {
  onPlayVideo: (video: LightboxVideo) => void;
}

export function MetalKernelsSection({ onPlayVideo }: MetalKernelsSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const panelId = useId();

  return (
    <section
      id="metal-kernels"
      className="metal-kernels-section"
      aria-labelledby="metal-kernels-heading"
    >
      <div className="container">
        <div
          className={`section-head-row section-head-row-collapsible${
            expanded ? '' : ' is-collapsed'
          }`}
        >
          <div className="section-head-copy">
            <div className="section-title-inline">
              <h2 id="metal-kernels-heading" className="section-title">
                Apple Silicon GPU Kernels
              </h2>
              <InfoTooltip
                spec={METAL_KERNEL_SCOPE_POPOVER}
                ariaLabel="Overview of Apple Silicon GPU Kernels"
                align="left"
              />
            </div>
          </div>

          <button
            type="button"
            className={`section-collapse-btn${expanded ? ' is-expanded' : ''}`}
            aria-expanded={expanded}
            aria-controls={panelId}
            aria-label={
              expanded
                ? 'Collapse Apple Silicon GPU Kernels section'
                : 'Expand Apple Silicon GPU Kernels section'
            }
            data-section-collapse="metal-kernels"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <ChevronDownIcon size={12} className="section-collapse-chevron" />
          </button>
        </div>

        <div
          id={panelId}
          className={`section-collapsible${expanded ? ' is-open' : ''}`}
          data-collapsible-panel="metal-kernels"
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <div className="section-collapsible-inner">
            <div className="section-collapsible-content">
              <div
                className="metal-kernels-grid"
                aria-label="Apple Silicon Metal GPU kernel packages"
              >
                {METAL_KERNEL_PROJECTS.map((item) => {
                  const archiveLink = item.links.find((l) => l.kind === 'archive');
                  const docLink =
                    item.links.find((l) => l.kind === 'paper') ??
                    item.links.find((l) => l.kind === 'release');
                  const githubLink = item.links.find((l) => l.kind === 'github');

                  return (
                    <article
                      key={item.id}
                      className="metal-kernel-card"
                      data-metal-kernel-id={item.id}
                    >
                      {item.video && (
                        <button
                          type="button"
                          className="metal-video-poster-btn"
                          onClick={() => {
                            const lb = projectToLightboxVideo(item);
                            if (lb) onPlayVideo(lb);
                          }}
                          aria-label={`Play ${item.title} video (${item.video.duration}): ${item.video.title}`}
                          data-video-play={item.id}
                          data-metal-video-play={item.id}
                        >
                          <img
                            src={item.video.posterSrc}
                            alt={item.video.posterAlt}
                            width={1280}
                            height={720}
                            decoding="async"
                            className="metal-video-poster-img"
                          />
                          <span className="ai-video-scrim" aria-hidden="true" />
                          <span className="ai-video-play-badge metal-play-badge" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M4.75 2.75L13.25 8L4.75 13.25V2.75Z" fill="currentColor" />
                            </svg>
                          </span>
                          <span className="ai-video-duration mono" aria-hidden="true">
                            {item.video.duration}
                          </span>
                        </button>
                      )}

                      <div className="metal-kernel-body">
                        <h3 className="metal-kernel-name">{item.title}</h3>

                        {item.video && (
                          <p className="metal-kernel-video-title">{item.video.title}</p>
                        )}

                        <p className="metal-kernel-summary">
                          {item.cardSummary ?? item.summary}
                        </p>

                        <div className="metal-kernel-actions">
                          {archiveLink ? (
                            <DownloadButton
                              href={archiveLink.href}
                              label={archiveLink.label}
                              variant="catalog"
                              dataDownloadId={item.id}
                            />
                          ) : (
                            <span />
                          )}
                          <div className="card-icon-actions">
                            {docLink && (
                              <IconLink
                                href={docLink.href}
                                label={
                                  docLink.label === 'Zenodo'
                                    ? `${item.title} Zenodo DOI`
                                    : `${item.title} ${docLink.label.toLowerCase()}`
                                }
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
                              spec={item.popover}
                              ariaLabel={`Technical details and limits for ${item.title}`}
                              align="right"
                            />
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
