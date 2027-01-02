import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { DOMAIN_TABS, type DomainId } from '../data/projects.ts';
import { CheckSmallIcon, ChevronDownIcon, FilterFunnelIcon } from './Marks.tsx';

interface DomainFilterMenuProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
  ariaLabel: string;
  dataScope: 'featured' | 'catalog';
}

const MENU_EXIT_DELAY = 130;

function getExitDelay(): number {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return 0;
  }
  return MENU_EXIT_DELAY;
}

export function DomainFilterMenu({
  activeDomain,
  onSelectDomain,
  ariaLabel,
  dataScope,
}: DomainFilterMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();

  const activeSpec = DOMAIN_TABS.find((t) => t.id === activeDomain) ?? DOMAIN_TABS[0];
  const isFiltered = activeDomain !== 'all';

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

  const positionMenu = useCallback(() => {
    const btn = triggerRef.current;
    const menu = menuRef.current;
    if (!btn || !menu) return;

    const pad = 12;
    const gap = 6;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = btn.getBoundingClientRect();
    const width = Math.min(220, vw - pad * 2);
    const left = Math.max(pad, Math.min(rect.right - width, vw - pad - width));
    const belowTop = rect.bottom + gap;
    const maxHeight = Math.max(160, Math.min(340, vh - belowTop - pad));

    menu.style.width = `${Math.round(width)}px`;
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(belowTop)}px`;
    menu.style.maxHeight = `${Math.round(maxHeight)}px`;
    menu.style.visibility = 'visible';
  }, []);

  useLayoutEffect(() => {
    if (!mounted) return;
    positionMenu();
    let rafId = 0;
    if (open) {
      void menuRef.current?.offsetHeight;
      rafId = window.requestAnimationFrame(() => {
        setEntered(true);
      });
    }
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mounted, open, positionMenu]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleResize = () => {
      setOpen(false);
    };

    const handleScroll = () => {
      positionMenu();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [open, positionMenu]);

  return (
    <div className="filter-menu-group" data-filter-scope={dataScope}>
      <button
        ref={triggerRef}
        type="button"
        className={`filter-menu-btn${isFiltered ? ' is-filtered' : ''}${open ? ' is-open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={isFiltered ? `${ariaLabel}: ${activeSpec.label}` : ariaLabel}
        data-filter-trigger={dataScope}
        onClick={() => setOpen((prev) => !prev)}
      >
        <FilterFunnelIcon size={13.5} />
        <span>{isFiltered ? `Filter: ${activeSpec.label}` : 'Filter'}</span>
        <ChevronDownIcon size={11} className="filter-menu-chevron" />
      </button>

      {isFiltered && (
        <button
          type="button"
          className="filter-clear-btn"
          aria-label={`Clear ${activeSpec.label} filter`}
          data-filter-clear={dataScope}
          onClick={() => {
            onSelectDomain('all');
            setOpen(false);
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}

      {mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={open ? menuId : undefined}
            className={`filter-menu-popover${entered && open ? ' is-open' : ''}`}
            role={open ? 'menu' : undefined}
            aria-label={open ? ariaLabel : undefined}
            aria-hidden={!open || undefined}
            data-filter-menu={open ? dataScope : undefined}
            style={{ visibility: 'hidden' }}
          >
            {DOMAIN_TABS.map((tab) => {
              const isSelected = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  data-domain-option={tab.id}
                  className={`filter-menu-option${isSelected ? ' is-selected' : ''}`}
                  onClick={() => {
                    onSelectDomain(tab.id);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span className="filter-menu-option-lead">
                    <span className={`filter-swatch filter-swatch-${tab.id}`} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </span>
                  <span className="filter-menu-check" aria-hidden="true">
                    {isSelected ? <CheckSmallIcon size={13} /> : null}
                  </span>
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
