import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROJECT_SUITE_GROUPS, type ProjectSiteId } from '../data/projectSuite.ts';

interface ProjectSwitcherProps {
  currentId: ProjectSiteId;
  compact?: boolean;
}

export function ProjectSwitcher({ currentId, compact = false }: ProjectSwitcherProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();

  const positionMenu = useCallback(() => {
    const btn = buttonRef.current;
    const menu = menuRef.current;
    if (!btn || !menu) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = btn.getBoundingClientRect();
    const panelWidth = Math.min(vw >= 640 ? 520 : 340, vw - 24);
    const left = Math.max(12, Math.min(rect.right - panelWidth, vw - panelWidth - 12));
    const top = Math.max(12, rect.bottom + 8);
    const maxHeight = Math.max(180, Math.min(540, vh - top - 16));

    menu.style.width = `${Math.round(panelWidth)}px`;
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
    menu.style.maxHeight = `${Math.round(maxHeight)}px`;
    menu.style.visibility = 'visible';
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    positionMenu();
  }, [open, positionMenu]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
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
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`project-switcher-btn${compact ? ' is-compact' : ''}${open ? ' is-open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>Projects</span>
        <svg
          className="project-switcher-chevron"
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.25L6 7.75L9.5 4.25"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </svg>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            className="project-switcher-menu"
            role="menu"
            aria-label="Research projects"
            style={{ visibility: 'hidden' }}
          >
            <div className="project-switcher-menu-head">
              <span className="project-switcher-menu-kicker mono">Research Suite</span>
            </div>

            <div className="project-switcher-grid">
              {PROJECT_SUITE_GROUPS.map((group) => (
                <section key={group.label} className="project-switcher-group">
                  <div className="project-switcher-group-label mono">{group.label}</div>
                  <div className="project-switcher-group-list">
                    {group.items.map((item) => {
                      const isCurrent = item.id === currentId;
                      const resolvedHref =
                        currentId === 'hub' && item.hubHref ? item.hubHref : item.href;

                      return (
                        <a
                          key={item.id}
                          href={resolvedHref}
                          role="menuitem"
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`project-switcher-item${isCurrent ? ' is-current' : ''}`}
                          onClick={(event) => {
                            if (isCurrent) {
                              event.preventDefault();
                              setOpen(false);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                              return;
                            }
                            setOpen(false);
                          }}
                        >
                          <span className="project-switcher-item-top">
                            <span className="project-switcher-item-title">{item.title}</span>
                            {isCurrent && (
                              <span className="project-switcher-current-badge mono">Current</span>
                            )}
                          </span>
                          <span className="project-switcher-item-sub">{item.subtitle}</span>
                        </a>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
