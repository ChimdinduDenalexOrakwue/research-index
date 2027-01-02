import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const TOOLTIP_EXIT_DELAY = 130;

function getExitDelay(): number {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return 0;
  }
  return TOOLTIP_EXIT_DELAY;
}

export function usePortalTooltip() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const pointerDownRef = useRef(false);
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const tipRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (visible) {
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
  }, [visible, mounted]);

  useLayoutEffect(() => {
    if (!mounted) return;

    const positionTip = () => {
      const anchor = anchorRef.current;
      const tip = tipRef.current;
      if (!anchor || !tip) return;

      const pad = 10;
      const gap = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const aRect = anchor.getBoundingClientRect();
      const tWidth = tip.offsetWidth;
      const tHeight = tip.offsetHeight;

      const anchorCenterX = aRect.left + aRect.width / 2;
      let left = anchorCenterX - tWidth / 2;
      left = Math.max(pad, Math.min(vw - pad - tWidth, left));

      const aboveTop = aRect.top - gap - tHeight;
      const belowTop = aRect.bottom + gap;
      const placeAbove = aboveTop >= pad;
      let top = placeAbove ? aboveTop : belowTop;
      top = Math.max(pad, Math.min(vh - pad - tHeight, top));

      const caretX = Math.max(10, Math.min(tWidth - 10, anchorCenterX - left));

      tip.dataset.placement = placeAbove ? 'top' : 'bottom';
      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(top)}px`;
      tip.style.setProperty('--caret-x', `${Math.round(caretX)}px`);
      tip.style.visibility = 'visible';
    };

    positionTip();

    let rafId = 0;
    if (visible) {
      void tipRef.current?.offsetHeight;
      rafId = window.requestAnimationFrame(() => {
        setEntered(true);
      });
    }

    window.addEventListener('scroll', positionTip, { passive: true, capture: true });
    window.addEventListener('resize', positionTip);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', positionTip, { capture: true });
      window.removeEventListener('resize', positionTip);
    };
  }, [mounted, visible]);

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

  const handlers = {
    onMouseEnter: () => setVisible(true),
    onMouseLeave: () => setVisible(false),
    onPointerDown: () => {
      pointerDownRef.current = true;
      setVisible(false);
      window.setTimeout(() => {
        pointerDownRef.current = false;
      }, 0);
    },
    onFocus: () => {
      if (!pointerDownRef.current) {
        setVisible(true);
      }
    },
    onBlur: () => setVisible(false),
  };

  return {
    anchorRef,
    tipRef,
    mounted,
    isOpen: entered && visible,
    handlers,
  };
}
