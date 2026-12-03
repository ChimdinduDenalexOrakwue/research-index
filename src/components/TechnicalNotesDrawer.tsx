import { useId, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/projects.ts';

function renderDrawerTitle(project: ProjectItem) {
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

export function TechnicalNotesDrawer() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section className="tech-drawer-section" aria-label="Technical notes and verification">
      <div className="container">
        <div className={`tech-drawer${open ? ' is-open' : ''}`}>
          <button
            type="button"
            className="tech-drawer-summary"
            data-tech-drawer-toggle=""
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <div className="tech-drawer-summary-left">
              <span className="tech-drawer-title">Technical notes &amp; verification</span>
              <span className="tech-drawer-hint">
                Open this panel for full benchmark stats, test limits, Zenodo DOIs, and licenses
                across all 11 projects.
              </span>
            </div>
            <span className="tech-drawer-toggle mono" aria-hidden="true">
              <span>{open ? 'Hide details' : 'Show details'}</span>
              <svg
                className="tech-drawer-chevron"
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </button>

          {open && (
            <div id={panelId} className="tech-drawer-body" data-tech-drawer-panel="">
              <div className="tech-drawer-banner">
                <p className="tech-drawer-intro">
                  Every project keeps modeled estimates separate from wet-lab tests and links to
                  runnable check scripts, dual certificates, or Lean 4 proofs. Blood-Brain Barrier
                  (BBB K<sub className="chem-sub">p,uu</sub>) stays marked in progress until accuracy
                  meets our target.
                </p>
                <div className="tech-drawer-licenses mono">
                  <span className="license-tag">MIT · Core repos</span>
                  <span className="license-tag">Apache-2.0 · LeftToSolve</span>
                  <span className="license-tag">CC-BY 4.0 · 8 Zenodo Concept DOIs</span>
                </div>
              </div>

              <div className="tech-notes-grid">
                {PROJECTS.map((project) => {
                  const paperLink = project.links.find((l) => l.kind === 'paper');
                  const releaseLink = project.links.find((l) => l.kind === 'release');
                  return (
                    <article key={project.id} className="tech-note-card">
                      <div className="tech-note-head">
                        <div className="tech-note-title-row">
                          <span className="project-index mono">{project.index}</span>
                          <h3 className="tech-note-title">{renderDrawerTitle(project)}</h3>
                        </div>
                        <div className="tech-note-tags">
                          <span className="license-tag mono">{project.licenseLabel}</span>
                          {project.statusBadge === 'Partial' && (
                            <span className="status-tag status-tag-partial mono">In progress</span>
                          )}
                        </div>
                      </div>
                      <p className="tech-note-body">{project.popover.body}</p>
                      <div className="tech-note-foot mono">
                        <span className="tech-note-meta">{project.popover.metaValue}</span>
                        <span className="tech-note-links">
                          {paperLink && (
                            <a
                              href={paperLink.href}
                              target="_blank"
                              rel="noreferrer"
                              className="quiet-link"
                            >
                              Concept DOI ↗
                            </a>
                          )}
                          {releaseLink && (
                            <a
                              href={releaseLink.href}
                              target="_blank"
                              rel="noreferrer"
                              className="quiet-link"
                            >
                              Release ↗
                            </a>
                          )}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
