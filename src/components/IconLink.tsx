import { createPortal } from 'react-dom';
import { GitHubIcon, PaperIcon, XLogoIcon } from './Marks.tsx';
import { usePortalTooltip } from './usePortalTooltip.ts';

export type IconLinkGlyph = 'paper' | 'github' | 'x';

interface IconLinkProps {
  href: string;
  label: string;
  icon: IconLinkGlyph;
  variant?: 'header' | 'card' | 'footer' | 'lightbox';
  dataAiPaperDoi?: string;
}

export function IconLink({
  href,
  label,
  icon,
  variant = 'card',
  dataAiPaperDoi,
}: IconLinkProps) {
  const { anchorRef, tipRef, mounted, isOpen, handlers } = usePortalTooltip();
  const isAnchor = href.startsWith('#');

  const glyph =
    icon === 'paper' ? (
      <PaperIcon size={16} />
    ) : icon === 'github' ? (
      <GitHubIcon size={16} />
    ) : (
      <XLogoIcon size={15} />
    );

  return (
    <>
      <a
        ref={anchorRef}
        href={href}
        target={isAnchor ? undefined : '_blank'}
        rel={isAnchor ? undefined : 'noopener noreferrer'}
        aria-label={label}
        data-tooltip={label}
        data-icon-link={icon}
        data-ai-paper-doi={dataAiPaperDoi}
        className={`icon-link icon-link-${variant}`}
        {...handlers}
      >
        {glyph}
      </a>
      {mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={tipRef}
            className={`icon-hover-tooltip${isOpen ? ' is-open' : ''}`}
            aria-hidden="true"
            style={{ visibility: 'hidden' }}
          >
            {label}
          </span>,
          document.body,
        )}
    </>
  );
}
