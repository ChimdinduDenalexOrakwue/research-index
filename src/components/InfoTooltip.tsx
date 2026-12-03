import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { PopoverSpec } from '../data/projects.ts';
import { InfoIcon } from './Marks.tsx';

interface InfoTooltipProps {
  spec: PopoverSpec;
  ariaLabel: string;
  align?: 'left' | 'right' | 'center';
  darkSurface?: boolean;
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
  const [placedAbove, setPlacedAbove] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const popoverRef = useRef<HTMLSpanElement | null>(null);
  const tipId = useId();

  const open = hovered || focused || pinned;

  useLayoutEffect(() => {
    if (!open) {
      setPlacedAbove(false);
      return;
    }
    const positionPopover = () => {
      const el = popoverRef.current;
      const wrap = wrapRef.current;
      if (!el || !wrap) return;

      // 1. Reset placement to measure natural bounding box
      el.classList.remove('above');
      const baseTransform = align === 'center' ? 'translateX(-50%)' : 'translateX(0px)';
      el.style.transform = baseTransform;

      const wrapRect = wrap.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 12;

      // 2. Flip above if clipped near viewport bottom and more room exists above (below sticky header)
      const spaceBelow = vh - wrapRect.bottom - pad;
      const spaceAbove = wrapRect.top - 64;
      const shouldFlip = rect.height > spaceBelow && spaceAbove > spaceBelow;
      if (shouldFlip) {
        el.classList.add('above');
      }
      setPlacedAbove(shouldFlip);

      // 3. Clamp horizontally inside viewport
      const nextRect = el.getBoundingClientRect();
      let dx = 0;
      if (nextRect.right > vw - pad) {
        dx = vw - pad - nextRect.right;
      }
      if (nextRect.left + dx < pad) {
        dx = pad - nextRect.left;
      }
      if (dx !== 0) {
        el.style.transform =
          align === 'center' ? `translateX(calc(-50% + ${dx}px))` : `translateX(${dx}px)`;
      }
    };

    positionPopover();
    window.addEventListener('resize', positionPopover);
    window.addEventListener('scroll', positionPopover, { passive: true });
    return () => {
      window.removeEventListener('resize', positionPopover);
      window.removeEventListener('scroll', positionPopover);
    };
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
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
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) {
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
        onClick={(e) => {
          e.stopPropagation();
          setPinned((v) => !v);
        }}
      >
        <InfoIcon />
      </button>
      {open && (
        <span
          ref={popoverRef}
          id={tipId}
          className={`info-popover ${align}${placedAbove ? ' above' : ''}`}
          role="tooltip"
        >
          <span className="info-popover-header mono">{spec.header}</span>
          <span className="info-popover-body">{spec.body}</span>
          {spec.metaValue && (
            <span className="info-popover-meta mono">
              {spec.metaLabel && <span className="info-popover-meta-label">{spec.metaLabel}</span>}
              <span className="info-popover-meta-val">{spec.metaValue}</span>
            </span>
          )}
        </span>
      )}
    </span>
  );
}
