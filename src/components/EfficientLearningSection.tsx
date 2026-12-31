import {
  AI_EXPLORER_GITHUB_URL,
  AI_EXPLORER_SCOPE_POPOVER,
  AI_PAPER_MODULES,
  AI_PROGRAM_OVERVIEW_DOI_URL,
} from '../data/efficientLearning.ts';
import { AI_EXPLORER_URL, type DomainId } from '../data/projects.ts';
import { InfoTooltip } from './InfoTooltip.tsx';
import { DualFastMark } from './Marks.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface EfficientLearningSectionProps {
  activeDomain: DomainId;
  onPlayVideo: (video: LightboxVideo) => void;
}

export function EfficientLearningSection({
  activeDomain,
  onPlayVideo,
}: EfficientLearningSectionProps) {
  const isDimmed = activeDomain !== 'all' && activeDomain !== 'materials';

  return (
    <section
      id="efficient-ai"
      className={`ai-explorer-section${isDimmed ? ' is-dimmed' : ''}`}
      aria-labelledby="efficient-ai-heading"
    >
      <div className="container">
        <div className="ai-explorer-head">
          <div className="section-head-copy">
            <div className="section-title-inline">
              <DualFastMark size={24} className="ai-section-mark" />
              <h2 id="efficient-ai-heading" className="section-title">
                Efficient Learning
              </h2>
              <InfoTooltip
                icon="question"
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
              rel="noreferrer"
              className="primary-btn"
            >
              Open AI Explorer ↗
            </a>
            <a
              href={AI_PROGRAM_OVERVIEW_DOI_URL}
              target="_blank"
              rel="noreferrer"
              className="quiet-link"
              title="Program Overview · DOI 10.5281/zenodo.25373798"
            >
              Zenodo
            </a>
            <a
              href={AI_EXPLORER_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="quiet-link"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="ai-paper-grid" aria-label="Papers in the Efficient Learning explorer">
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
                      label: 'Interactive Sandbox ↗',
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
                  <InfoTooltip
                    icon="question"
                    spec={mod.popover}
                    ariaLabel={`Conceptual details and trade-offs for ${mod.name}`}
                    align="right"
                  />
                </div>
                <p className="ai-paper-summary">{mod.summary}</p>
                <div className="ai-paper-links">
                  <a
                    href={mod.sandboxUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ai-paper-link"
                  >
                    Sandbox ↗
                  </a>
                  <a
                    href={mod.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ai-paper-link"
                    data-ai-paper-pdf={mod.id}
                  >
                    PDF ↗
                  </a>
                  <a
                    href={mod.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ai-paper-link"
                    data-ai-paper-doi={mod.id}
                    title={`Zenodo Concept DOI for ${mod.name}`}
                  >
                    DOI ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
