import {
  AI_EXPLORER_URL,
  AUTHOR_LEGAL_NAME,
  AUTHOR_NAME,
  EXTERNAL_PROFILES,
} from '../data/projects.ts';
import { GitHubIcon, OrcidIcon, PypiIcon, XLogoIcon, ZenodoDocIcon } from './Marks.tsx';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-ants-row">
          <a
            href={AI_EXPLORER_URL}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
          >
            <span>AI Explorer ↗</span>
          </a>
          <span className="footer-vrule" aria-hidden="true" />
          <a
            href={EXTERNAL_PROFILES.orcid}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            title={`ORCID — ${AUTHOR_LEGAL_NAME}`}
          >
            <OrcidIcon />
            <span>ORCID</span>
          </a>
          <span className="footer-vrule" aria-hidden="true" />
          <a
            href={EXTERNAL_PROFILES.github}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <span className="footer-vrule" aria-hidden="true" />
          <a
            href={EXTERNAL_PROFILES.pypi}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
          >
            <PypiIcon />
            <span>PyPI</span>
          </a>
          <span className="footer-vrule" aria-hidden="true" />
          <a
            href={EXTERNAL_PROFILES.zenodo}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
          >
            <ZenodoDocIcon />
            <span>Zenodo</span>
          </a>
          <span className="footer-vrule" aria-hidden="true" />
          <a
            href={EXTERNAL_PROFILES.x}
            target="_blank"
            rel="noreferrer"
            className="footer-icon-link"
            title={`X — ${AUTHOR_NAME}`}
            aria-label={`X — ${AUTHOR_NAME}`}
          >
            <XLogoIcon />
            <span>X</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
