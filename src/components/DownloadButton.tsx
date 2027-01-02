import { createPortal } from 'react-dom';
import { usePortalTooltip } from './usePortalTooltip.ts';

export type DownloadButtonVariant = 'catalog' | 'primary' | 'lightbox';

interface DownloadButtonProps {
  href: string;
  label: string;
  variant?: DownloadButtonVariant;
  dataDownloadId?: string;
}

const VARIANT_CLASS: Record<DownloadButtonVariant, string> = {
  catalog: 'catalog-open-btn',
  primary: 'primary-btn',
  lightbox: 'video-lightbox-sandbox-link',
};

export function DownloadButton({
  href,
  label,
  variant = 'catalog',
  dataDownloadId,
}: DownloadButtonProps) {
  const { anchorRef, tipRef, mounted, isOpen, handlers } = usePortalTooltip();
  const hasDownloadPrefix = label.startsWith('Download ');

  return (
    <>
      <a
        ref={anchorRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        data-tooltip={label}
        data-download-btn="archive"
        data-download-id={dataDownloadId}
        className={VARIANT_CLASS[variant]}
        {...handlers}
      >
        Download ↓
      </a>
      {mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={tipRef}
            className={`icon-hover-tooltip icon-hover-tooltip-archive${isOpen ? ' is-open' : ''}`}
            aria-hidden="true"
            style={{ visibility: 'hidden' }}
          >
            {hasDownloadPrefix ? (
              <>
                <span>Download </span>
                <span className="icon-tooltip-file mono">{label.slice('Download '.length)}</span>
              </>
            ) : (
              label
            )}
          </span>,
          document.body,
        )}
    </>
  );
}
