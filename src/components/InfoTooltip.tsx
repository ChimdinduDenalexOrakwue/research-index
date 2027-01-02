import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { PopoverSpec } from '../data/projects.ts';
import { LightbulbIcon } from './Marks.tsx';

interface InfoTooltipProps {
  spec: PopoverSpec;
  ariaLabel: string;
  align?: 'left' | 'right' | 'center';
  darkSurface?: boolean;
}

const POPOVER_EXIT_DELAY = 130;

function getExitDelay(): number {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return 0;
  }
  return POPOVER_EXIT_DELAY;
}

export function InfoTooltip({
  spec,
  ariaLabel,
  align = 'left',
  darkSurface = false,
}: InfoTooltipProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const pointerDownRef = useRef(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const popoverRef = useRef<HTMLSpanElement | null>(null);
  const tipId = useId();

  const open = hovered || focused || pinned;

  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    setEntered(false);
    if (!mounted) return;
    const delay = getExitDelay();
    if (delay === 0) {
      setMounted(false);
      return;
    }
    const timer = window.setTimeout(() => setMounted(false), delay);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  useLayoutEffect(() => {
    if (!mounted) return;

    const positionPopover = () => {
      const el = popoverRef.current;
      const wrap = wrapRef.current;
      if (!el || !wrap) return;

      const pad = 12;
      const gap = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const wrapRect = wrap.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;

      let left: number;
      if (align === 'right') {
        left = wrapRect.right - w;
      } else if (align === 'center') {
        left = wrapRect.left + wrapRect.width / 2 - w / 2;
      } else {
        left = wrapRect.left;
      }
      left = Math.max(pad, Math.min(vw - pad - w, left));

      const belowTop = wrapRect.bottom + gap;
      const aboveTop = wrapRect.top - gap - h;
      const spaceBelow = vh - pad - belowTop;
      const spaceAbove = wrapRect.top - gap - pad;

      let top: number;
      let placement: 'bottom' | 'top';
      if (h <= spaceBelow) {
        top = belowTop;
        placement = 'bottom';
      } else if (h <= spaceAbove) {
        top = aboveTop;
        placement = 'top';
      } else if (spaceAbove > spaceBelow) {
        top = aboveTop;
        placement = 'top';
      } else {
        top = belowTop;
        placement = 'bottom';
      }
      top = Math.max(pad, Math.min(vh - pad - h, top));

      el.dataset.placement = placement;
      el.dataset.align = align;
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
      el.style.visibility = 'visible';
    };

    positionPopover();

    let rafId = 0;
    if (open) {
      void popoverRef.current?.offsetHeight;
      rafId = window.requestAnimationFrame(() => {
        setEntered(true);
      });
    }

    window.addEventListener('resize', positionPopover);
    window.addEventListener('scroll', positionPopover, { passive: true, capture: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', positionPopover);
      window.removeEventListener('scroll', positionPopover, { capture: true });
    };
  }, [mounted, open, align]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        wrapRef.current &&
        !wrapRef.current.contains(target) &&
        !popoverRef.current?.contains(target)
      ) {
        setPinned(false);
        setHovered(false);
        setFocused(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinned(false);
        setHovered(false);
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <span
      ref={wrapRef}
      className="info-popover-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (!pointerDownRef.current) {
          setFocused(true);
        }
      }}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (!wrapRef.current?.contains(next) && !popoverRef.current?.contains(next)) {
          setFocused(false);
        }
      }}
    >
      <button
        type="button"
        className={`info-trigger${darkSurface ? ' info-trigger-dark' : ''}`}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        onPointerDown={() => {
          pointerDownRef.current = true;
          window.setTimeout(() => {
            pointerDownRef.current = false;
          }, 0);
        }}
        onClick={(e) => {
          e.stopPropagation();
          setPinned((prev) => {
            const next = !prev;
            if (!next) {
              setHovered(false);
              setFocused(false);
            }
            return next;
          });
        }}
      >
        <LightbulbIcon size={16} />
      </button>
      {mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={popoverRef}
            id={open ? tipId : undefined}
            className={`info-popover${entered && open ? ' is-open' : ''}`}
            role={open ? 'tooltip' : undefined}
            aria-hidden={!open || undefined}
            style={{ visibility: 'hidden' }}
            onMouseEnter={() => {
              if (open) setHovered(true);
            }}
            onMouseLeave={() => setHovered(false)}
          >
            <span className="info-popover-header mono">{spec.header}</span>
            <span className="info-popover-body">{spec.body}</span>
            {spec.metaValue && (
              <span className="info-popover-meta mono">
                {spec.metaLabel && (
                  <span className="info-popover-meta-label">{spec.metaLabel}</span>
                )}
                <span className="info-popover-meta-val">{spec.metaValue}</span>
              </span>
            )}
          </span>,
          document.body,
        )}
    </span>
  );
}
