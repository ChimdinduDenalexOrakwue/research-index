import { useId, useState } from 'react';
import {
  AI_EXPLORER_GITHUB_URL,
  AI_EXPLORER_SCOPE_POPOVER,
  AI_PAPER_MODULES,
  AI_PROGRAM_OVERVIEW_DOI_URL,
} from '../data/efficientLearning.ts';
import { AI_EXPLORER_URL } from '../data/projects.ts';
import { IconLink } from './IconLink.tsx';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ChevronDownIcon, DualFastMark } from './Marks.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface EfficientLearningSectionProps {
  onPlayVideo: (video: LightboxVideo) => void;
}

export function EfficientLearningSection({ onPlayVideo }: EfficientLearningSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const panelId = useId();

  return (
    <section
      id="efficient-ai"
      className="ai-explorer-section"
      aria-labelledby="efficient-ai-heading"
    >
      <div className="container">
        <div
          className={`ai-explorer-head section-head-row-collapsible${
            expanded ? '' : ' is-collapsed'
          }`}
        >
          <div className="section-head-copy">
            <div className="section-title-inline">
              <DualFastMark size={24} className="ai-section-mark" />
              <h2 id="efficient-ai-heading" className="section-title">
                Efficient Learning
              </h2>
              <InfoTooltip
                spec={AI_EXPLORER_SCOPE_POPOVER}
                ariaLabel="Overview of the Efficient Learning interactive explorer"
                align="left"
              />
            </div>
          </div>

          <div className="ai-explorer-links">
            <a
              href={AI_EXPLORER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn primary-btn-pine"
            >
              Open AI Explorer ↗
            </a>
            <div className="card-icon-actions">
              <IconLink
                href={AI_PROGRAM_OVERVIEW_DOI_URL}
                label="Program Overview paper"
                icon="paper"
                variant="card"
              />
              <IconLink
                href={AI_EXPLORER_GITHUB_URL}
                label="GitHub"
                icon="github"
                variant="card"
              />
            </div>
            <button
              type="button"
              className={`section-collapse-btn${expanded ? ' is-expanded' : ''}`}
              aria-expanded={expanded}
              aria-controls={panelId}
              aria-label={
                expanded
                  ? 'Collapse Efficient Learning section'
                  : 'Expand Efficient Learning section'
              }
              data-section-collapse="efficient-ai"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <ChevronDownIcon size={12} className="section-collapse-chevron" />
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className={`section-collapsible${expanded ? ' is-open' : ''}`}
          data-collapsible-panel="efficient-ai"
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <div className="section-collapsible-inner">
            <div className="section-collapsible-content">
              <div
                className="ai-paper-grid"
                aria-label="Papers in the Efficient Learning explorer"
              >
                {AI_PAPER_MODULES.map((mod) => (
                  <article key={mod.id} className="ai-paper-tile" data-ai-module-id={mod.id}>
                    <button
                      type="button"
                      className="ai-video-poster-btn"
                      onClick={() =>
                        onPlayVideo({
                          id: mod.id,
                          badgeLabel: mod.name,
                          title: mod.video.title,
                          duration: mod.video.duration,
                          slug: mod.video.slug,
                          posterSrc: mod.video.posterSrc,
                          videoUrl: mod.video.videoUrl,
                          captionsSrc: mod.video.captionSrc,
                          primaryLink: {
                            label: 'Open AI Explorer ↗',
                            href: mod.sandboxUrl,
                          },
                        })
                      }
                      aria-label={`Play ${mod.name} video explainer (${mod.video.duration}): ${mod.video.title}`}
                      data-video-play={mod.id}
                    >
                      <img
                        src={mod.video.posterSrc}
                        alt={mod.video.posterAlt}
                        width={1280}
                        height={720}
                        decoding="async"
                        className="ai-video-poster-img"
                      />
                      <span className="ai-video-scrim" aria-hidden="true" />
                      <span className="ai-video-play-badge" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4.75 2.75L13.25 8L4.75 13.25V2.75Z" fill="currentColor" />
                        </svg>
                      </span>
                      <span className="ai-video-duration mono" aria-hidden="true">
                        {mod.video.duration}
                      </span>
                    </button>

                    <div className="ai-paper-body">
                      <div className="ai-paper-top">
                        <h3 className="ai-paper-name">{mod.name}</h3>
                        <div className="card-icon-actions">
                          <IconLink
                            href={mod.doiUrl}
                            label={`${mod.name} paper`}
                            icon="paper"
                            variant="card"
                            dataAiPaperDoi={mod.id}
                          />
                          <InfoTooltip
                            spec={mod.popover}
                            ariaLabel={`Summary and trade-offs for ${mod.name}`}
                            align="right"
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
