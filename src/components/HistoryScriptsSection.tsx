import { HISTORY_SCRIPT_VIDEOS } from '../data/historyScripts.ts';
import { IconLink } from './IconLink.tsx';
import { InfoTooltip } from './InfoTooltip.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface HistoryScriptsSectionProps {
  onPlayVideo: (video: LightboxVideo) => void;
}

export function HistoryScriptsSection({ onPlayVideo }: HistoryScriptsSectionProps) {
  return (
    <section
      id="history-scripts"
      className="history-scripts-section"
      aria-labelledby="history-scripts-heading"
    >
      <div className="container">
        <div className="section-head-row">
          <div className="section-head-copy">
            <h2 id="history-scripts-heading" className="section-title">
              History &amp; Ancient Scripts
            </h2>
          </div>
        </div>

        <div className="history-scripts-grid">
          {HISTORY_SCRIPT_VIDEOS.map((item) => (
            <article
              key={item.id}
              className="history-video-card"
              data-history-id={item.id}
            >
              <button
                type="button"
                className="history-poster-btn"
                onClick={() => onPlayVideo(item.video)}
                aria-label={`Play ${item.video.title} (${item.video.duration})`}
                data-video-play={item.id}
                data-history-video-play={item.id}
              >
                <img
                  src={item.video.posterSrc}
                  alt={item.posterAlt}
                  width={1280}
                  height={720}
                  decoding="async"
                  className="history-poster-img"
                />
                <span className="ai-video-scrim" aria-hidden="true" />
                <span className="ai-video-play-badge history-play-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4.75 2.75L13.25 8L4.75 13.25V2.75Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="ai-video-duration mono" aria-hidden="true">
                  {item.video.duration}
                </span>
              </button>

              <div className="history-card-body">
                <div className="history-card-row">
                  <h3 className="history-card-title">{item.video.title}</h3>
                  <div className="card-icon-actions">
                    {item.links.map((link) => (
                      <IconLink
                        key={link.href}
                        href={link.href}
                        label={link.label}
                        icon="paper"
                        variant="card"
                      />
                    ))}
                    <InfoTooltip
                      spec={item.popover}
                      ariaLabel={`Primary-source details for ${item.video.title}`}
                      align="right"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
