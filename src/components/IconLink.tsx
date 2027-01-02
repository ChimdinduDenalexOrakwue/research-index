import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GitHubIcon, PaperIcon, XLogoIcon } from './Marks.tsx';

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
  const [visible, setVisible] = useState(false);
  const pointerDownRef = useRef(false);
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const tipRef = useRef<HTMLSpanElement | null>(null);
  const isAnchor = href.startsWith('#');

  useLayoutEffect(() => {
    if (!visible) return;

    const positionTip = () => {
      const anchor = anchorRef.current;
      const tip = tipRef.current;
      if (!anchor || !tip) return;

      const pad = 10;
      const gap = 7;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const aRect = anchor.getBoundingClientRect();
      const tRect = tip.getBoundingClientRect();

      let left = aRect.left + aRect.width / 2 - tRect.width / 2;
      left = Math.max(pad, Math.min(vw - pad - tRect.width, left));

      const aboveTop = aRect.top - gap - tRect.height;
      const belowTop = aRect.bottom + gap;
      let top = aboveTop >= pad ? aboveTop : belowTop;
      top = Math.max(pad, Math.min(vh - pad - tRect.height, top));

      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(top)}px`;
      tip.style.visibility = 'visible';
    };

    positionTip();
    window.addEventListener('scroll', positionTip, { passive: true, capture: true });
    window.addEventListener('resize', positionTip);
    return () => {
      window.removeEventListener('scroll', positionTip, { capture: true });
      window.removeEventListener('resize', positionTip);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visible]);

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
        rel={isAnchor ? undefined : 'noreferrer'}
        aria-label={label}
        data-tooltip={label}
        data-icon-link={icon}
        data-ai-paper-doi={dataAiPaperDoi}
        className={`icon-link icon-link-${variant}`}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onPointerDown={() => {
          pointerDownRef.current = true;
          setVisible(false);
          window.setTimeout(() => {
            pointerDownRef.current = false;
          }, 0);
        }}
        onFocus={() => {
          if (!pointerDownRef.current) {
            setVisible(true);
          }
        }}
        onBlur={() => setVisible(false)}
      >
        {glyph}
      </a>
      {visible &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={tipRef}
            className="icon-hover-tooltip"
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
