import { useId, useState } from 'react';
import { PROJECTS } from '../data/projects.ts';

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
              <span className="tech-drawer-title">Technical notes &amp; licenses</span>
            </div>
            <span className="tech-drawer-toggle mono" aria-hidden="true">
              <span>{open ? 'Hide' : 'Show'}</span>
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
                  Computer models are kept clearly separate from real lab tests. Every project links
                  to runnable code, checkable math proofs, or open data. Blood-Brain Barrier Entry
                  stays marked in progress while its paper is finished.
                </p>
                <div className="tech-drawer-licenses mono">
                  <span className="license-tag">MIT · Open code</span>
                  <span className="license-tag">Apache-2.0 · LeftToSolve</span>
                  <span className="license-tag">CC-BY 4.0 · Papers &amp; preprints</span>
                </div>
              </div>

              <div className="tech-notes-grid">
                {PROJECTS.map((project) => {
                  const liveLink = project.links.find((l) => l.kind === 'live');
                  const paperLink = project.links.find((l) => l.kind === 'paper');
                  const releaseLink = project.links.find((l) => l.kind === 'release');
                  return (
                    <article key={project.id} className="tech-note-card">
                      <div className="tech-note-head">
                        <div className="tech-note-title-row">
                          <h3 className="tech-note-title">{project.title}</h3>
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
                          {liveLink && (
                            <a
                              href={liveLink.href}
                              target="_blank"
                              rel="noreferrer"
                              className="quiet-link"
                            >
                              Live ↗
                            </a>
                          )}
                          {paperLink && (
                            <a
                              href={paperLink.href}
                              target="_blank"
                              rel="noreferrer"
                              className="quiet-link"
                            >
                              {paperLink.href.includes('doi.org') ? 'Paper ↗' : 'PDF ↗'}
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
