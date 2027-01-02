import type { ProjectItem } from '../data/projects.ts';
import { projectToLightboxVideo } from '../data/projects.ts';
import { DownloadButton } from './DownloadButton.tsx';
import { IconLink } from './IconLink.tsx';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ProjectMark } from './Marks.tsx';
import type { LightboxVideo } from './VideoLightbox.tsx';

interface FeaturedCardProps {
  project: ProjectItem;
  onPlayVideo: (video: LightboxVideo) => void;
}

export function FeaturedCard({ project, onPlayVideo }: FeaturedCardProps) {
  const primaryLink = project.links.find((l) => l.kind === 'live');
  const archiveLink = project.links.find((l) => l.kind === 'archive');
  const docLink =
    project.links.find((l) => l.kind === 'paper') ??
    project.links.find((l) => l.kind === 'release');
  const githubLink = project.links.find((l) => l.kind === 'github');

  return (
    <article
      className={`featured-card domain-${project.domain}`}
      data-project-id={project.id}
      data-domain={project.domain}
    >
      <div className="featured-card-head">
        <div className="featured-identity">
          {project.mark && (
            <div className="featured-mark-wrap">
              <ProjectMark mark={project.mark} size={36} className="featured-mark-svg" />
            </div>
          )}
          <div className="featured-title-stack">
            <h3 className="featured-title">{project.title}</h3>
          </div>
        </div>
        <div className="featured-head-badges">
          <span className={`domain-tag domain-tag-${project.domain} mono`}>
            {project.domainLabel}
          </span>
          {project.statusBadge === 'Partial' && (
            <span className="status-tag status-tag-partial mono">In progress</span>
          )}
        </div>
      </div>

      <p className="featured-summary">{project.summary}</p>

      {project.video && (
        <button
          type="button"
          className={`featured-video-poster featured-video-${project.domain}`}
          onClick={() => {
            const lb = projectToLightboxVideo(project);
            if (lb) onPlayVideo(lb);
          }}
          aria-label={`Play ${project.title} video (${project.video.duration}): ${project.video.title}`}
          data-video-play={project.id}
          data-featured-video-play={project.id}
        >
          <img
            src={project.video.posterSrc}
            alt={project.video.posterAlt}
            width={1280}
            height={720}
            decoding="async"
            className="featured-video-poster-img"
          />
          <span className="ai-video-scrim" aria-hidden="true" />
          <span className="featured-video-play-badge" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4.75 2.75L13.25 8L4.75 13.25V2.75Z" fill="currentColor" />
            </svg>
          </span>
          <span className="ai-video-duration mono" aria-hidden="true">
            {project.video.duration}
          </span>
        </button>
      )}

      <div className="card-actions">
        {primaryLink ? (
          <a
            href={primaryLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn"
          >
            Open ↗
          </a>
        ) : archiveLink ? (
          <DownloadButton
            href={archiveLink.href}
            label={archiveLink.label}
            variant="primary"
            dataDownloadId={project.id}
          />
        ) : (
          <span />
        )}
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
}
