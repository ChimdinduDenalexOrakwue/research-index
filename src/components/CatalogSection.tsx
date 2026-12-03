import {
  DOMAIN_TABS,
  filterCatalogProjects,
  type DomainId,
  type ProjectItem,
} from '../data/projects.ts';
import { InfoTooltip } from './InfoTooltip.tsx';
import { ProjectMark } from './Marks.tsx';

interface CatalogSectionProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
}

function renderProjectTitle(project: ProjectItem) {
  if (project.titleSubscript) {
    return (
      <>
        {project.titleSubscript.prefix}
        <sub className="chem-sub">{project.titleSubscript.sub}</sub>
        {project.titleSubscript.suffix}
      </>
    );
  }
  return project.title;
}

export function CatalogSection({ activeDomain, onSelectDomain }: CatalogSectionProps) {
  const visibleRows = filterCatalogProjects(activeDomain);

  return (
    <section id="catalog" className="catalog-section" aria-labelledby="catalog-heading">
      <div className="container">
        <div className="catalog-top-row">
          <div className="section-head-copy">
            <h2 id="catalog-heading" className="section-title">
              Complete research catalog
            </h2>
            <p className="section-intro">
              Projects 05–11 sit below the four tools above. Filter all 11 by field, or click any
              info icon for full notes.
            </p>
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
                  {tab.id !== 'all' && <span className="filter-count mono">{tab.count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="catalog-plate" role="tabpanel" aria-label="Research catalog entries">
          <div className="catalog-col-header mono" aria-hidden="true">
            <span>#</span>
            <span>PROJECT</span>
            <span>KEY RESULT</span>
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
                <div className="catalog-num mono">{project.index}</div>

                <div className="catalog-main">
                  <div className="catalog-title-row">
                    <div className="catalog-title-lead">
                      <span className="catalog-num-mobile mono">{project.index}</span>
                      {project.mark && (
                        <ProjectMark mark={project.mark} size={20} className="catalog-inline-mark" />
                      )}
                      <h3 className="catalog-title">{renderProjectTitle(project)}</h3>
                    </div>
                    <div className="catalog-tag-cluster">
                      <span className={`domain-tag domain-tag-${project.domain} mono`}>
                        {project.domainLabel}
                      </span>
                      <span className="license-tag mono">{project.licenseLabel}</span>
                      {project.statusBadge === 'Partial' && (
                        <span className="status-tag status-tag-partial mono">In progress</span>
                      )}
                    </div>
                  </div>
                  <p className="catalog-summary">{project.summary}</p>
                </div>

                <div className="catalog-metric-cell">
                  <span
                    className={`catalog-metric mono ${
                      project.statusBadge === 'Partial'
                        ? 'metric-accent-partial'
                        : `metric-accent-${project.domain}`
                    }`}
                  >
                    {project.metricPrimary}
                  </span>
                  <InfoTooltip
                    spec={project.popover}
                    ariaLabel={`Technical details for ${project.title}`}
                    align="right"
                  />
                </div>

                <div className="catalog-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        link.kind === 'live'
                          ? `catalog-live-link catalog-live-${project.domain}`
                          : 'quiet-link'
                      }
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
