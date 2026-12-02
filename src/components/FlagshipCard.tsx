import type { DomainId, ProjectItem } from '../data/projects.ts';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ProjectMark } from './Marks.tsx';

interface FlagshipCardProps {
  project: ProjectItem;
  activeDomain: DomainId;
}

export function FlagshipCard({ project, activeDomain }: FlagshipCardProps) {
  const isDimmed = activeDomain !== 'all' && project.domain !== activeDomain;
  const primaryLink = project.links.find((l) => l.kind === 'live');
  const secondaryLinks = project.links.filter((l) => l.kind !== 'live');

  return (
    <article
      className={`flagship-card domain-${project.domain}${isDimmed ? ' is-dimmed' : ''}`}
      data-project-id={project.id}
      data-domain={project.domain}
    >
      <div className="flagship-card-head">
        <div className="flagship-identity">
          {project.mark && (
            <div className="flagship-mark-wrap">
              <ProjectMark mark={project.mark} size={40} className="flagship-mark-svg" />
            </div>
          )}
          <div className="flagship-title-stack">
            <div className="flagship-meta-line mono">
              <span className="project-index">{project.index}</span>
              {project.host && (
                <>
                  <span className="meta-dot" aria-hidden="true">·</span>
                  <span className="project-host">{project.host}</span>
                </>
              )}
              <span className="meta-dot" aria-hidden="true">·</span>
              <span className="project-license">{project.licenseLabel}</span>
            </div>
            <h3 className="flagship-title">{project.title}</h3>
          </div>
        </div>
        <span className={`domain-tag domain-tag-${project.domain} mono`}>{project.domainLabel}</span>
      </div>

      <p className="flagship-summary">{project.summary}</p>

      <div className="flagship-metric-tray">
        <div className="flagship-metric-text mono">
          <span className={`metric-lead metric-accent-${project.domain}`}>{project.metricPrimary}</span>
          {project.metricDetail && (
            <>
              <span className="metric-sep" aria-hidden="true">·</span>
              <span className="metric-sub">{project.metricDetail}</span>
            </>
          )}
        </div>
        <InfoTooltip
          spec={project.popover}
          ariaLabel={`Technical details for ${project.title}`}
          align="right"
        />
      </div>

      <div className="flagship-actions">
        {primaryLink && (
          <a
            href={primaryLink.href}
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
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
    </article>
  );
}
