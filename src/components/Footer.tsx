import {
  AUTHOR_LEGAL_NAME,
  EXTERNAL_PROFILES,
} from '../data/projects.ts';
import { IconLink } from './IconLink.tsx';
import { OrcidIcon, PypiIcon, ZenodoDocIcon } from './Marks.tsx';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-ants-row">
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
          <IconLink
            href={EXTERNAL_PROFILES.github}
            label="GitHub"
            icon="github"
            variant="footer"
          />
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
          <IconLink
            href={EXTERNAL_PROFILES.x}
            label="X"
            icon="x"
            variant="footer"
          />
        </div>
      </div>
    </footer>
  );
}
