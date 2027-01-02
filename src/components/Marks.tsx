import type { MarkId } from '../data/projects.ts';

interface MarkProps {
  size?: number;
  className?: string;
}

/** 3.1 ThermoIDP — Steric Zipper (exact DESIGN_SPEC.md §3.1) */
export function ThermoIdpMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 11V5H11M33 5H39V11M39 33V39H33M11 39H5V33" stroke="#9AA3B0" strokeWidth="1.15" strokeLinecap="square" />
      <line x1="22" y1="7" x2="22" y2="37" stroke="#9AA3B0" strokeWidth="0.75" strokeDasharray="1.5 2" />
      <path d="M20.5 7H23.5M20.5 37H23.5" stroke="#9AA3B0" strokeWidth="0.9" />
      <path d="M13 8L16 12.5L13 17L16 21.5L13 26L16 30.5L13 36" stroke="#14181F" strokeWidth="2" strokeLinejoin="miter" strokeLinecap="square" />
      <path d="M31 8L28 12.5L31 17L28 21.5L31 26L28 30.5L31 36" stroke="#14181F" strokeWidth="2" strokeLinejoin="miter" strokeLinecap="square" />
      <path d="M16 12.5L20.8 11.1L23 12.5L20.8 13.9Z" fill="#C84B31" stroke="#9A321C" strokeWidth="0.7" />
      <path d="M16 21.5L20.8 20.1L23 21.5L20.8 22.9Z" fill="#C84B31" stroke="#9A321C" strokeWidth="0.7" />
      <path d="M16 30.5L20.8 29.1L23 30.5L20.8 31.9Z" fill="#C84B31" stroke="#9A321C" strokeWidth="0.7" />
      <path d="M28 17L23.2 15.6L21 17L23.2 18.4Z" fill="#14181F" stroke="#14181F" strokeWidth="0.6" />
      <path d="M28 26L23.2 24.6L21 26L23.2 27.4Z" fill="#14181F" stroke="#14181F" strokeWidth="0.6" />
      <line x1="17.5" y1="14.75" x2="26.5" y2="14.75" stroke="#C84B31" strokeWidth="0.65" opacity="0.55" strokeDasharray="1 1.5" />
      <line x1="17.5" y1="23.75" x2="26.5" y2="23.75" stroke="#C84B31" strokeWidth="0.65" opacity="0.55" strokeDasharray="1 1.5" />
      <path d="M13 17H9.2" stroke="#2457C5" strokeWidth="1.35" />
      <polygon points="9.2,15.3 7.3,17 9.2,18.7 11.1,17" fill="#2457C5" />
      <path d="M31 26H34.8" stroke="#2457C5" strokeWidth="1.35" />
      <polygon points="34.8,24.3 32.9,26 34.8,27.7 36.7,26" fill="#2457C5" />
      <rect x="12" y="7" width="2" height="2" fill="#14181F" />
      <rect x="30" y="7" width="2" height="2" fill="#14181F" />
      <rect x="12" y="35" width="2" height="2" fill="#14181F" />
      <rect x="30" y="35" width="2" height="2" fill="#14181F" />
      <circle cx="13" cy="26" r="1.35" fill="#F7F6F2" stroke="#14181F" strokeWidth="1" />
      <circle cx="31" cy="17" r="1.35" fill="#F7F6F2" stroke="#14181F" strokeWidth="1" />
    </svg>
  );
}

/** 3.2 ThermoAb — Axial Fv Dipole (exact DESIGN_SPEC.md §3.2) */
export function ThermoAbMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.5 39V24.2L11.2 12.6" stroke="#14181F" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M24.5 39V24.2L32.8 12.6" stroke="#14181F" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M19.5 27.6H24.5M19.5 30.8H24.5" stroke="#14181F" strokeWidth="1.15" />
      <path d="M17.2 39H26.8" stroke="#646E7D" strokeWidth="1" />
      <path d="M15.4 22.8L7.4 11.8" stroke="#14181F" strokeWidth="1.45" strokeLinecap="square" />
      <path d="M28.6 22.8L36.6 11.8" stroke="#14181F" strokeWidth="1.45" strokeLinecap="square" />
      <path d="M12.4 18.6L15.4 16.5M31.6 18.6L28.6 16.5" stroke="#9AA3B0" strokeWidth="0.9" />
      <path d="M5.4 10.6L8.7 7.1L12.7 11.3" stroke="#C84B31" strokeWidth="1.85" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M38.6 10.6L35.3 7.1L31.3 11.3" stroke="#C84B31" strokeWidth="1.85" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="9.1,9.3 10.6,10.8 9.1,12.3 7.6,10.8" fill="#C84B31" />
      <polygon points="34.9,9.3 36.4,10.8 34.9,12.3 33.4,10.8" fill="#C84B31" />
      <polygon points="22,32.5 24.1,34.6 22,36.7 19.9,34.6" fill="#2457C5" />
      <line x1="22" y1="31.5" x2="22" y2="20" stroke="#2457C5" strokeWidth="1.45" />
      <line x1="22" y1="20" x2="22" y2="8.4" stroke="#C84B31" strokeWidth="1.45" />
      <path d="M18.6 20H25.4" stroke="#9AA3B0" strokeWidth="0.85" />
      <polygon points="22,4.4 25.1,9.7 22,8.4 18.9,9.7" fill="#C84B31" />
    </svg>
  );
}

/** 3.3 ThermoRNA — Stem-Loop Hairpin (exact DESIGN_SPEC.md §3.3) */
export function ThermoRnaMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 9.5V4H9.5M34.5 4H40V9.5M40 34.5V40H34.5M9.5 40H4V34.5" stroke="#9AA3B0" strokeWidth="1.15" strokeLinecap="square" />
      <path d="M9.5 31.5H15.5V16.2C15.5 9.6 28.5 9.6 28.5 16.2V31.5H34.5" stroke="#14181F" strokeWidth="2.15" strokeLinecap="square" />
      <line x1="9.5" y1="31.5" x2="14.5" y2="31.5" stroke="#2457C5" strokeWidth="2.3" strokeLinecap="square" />
      <polygon points="9.2,29.3 7.2,31.5 9.2,33.7 11.2,31.5" fill="#2457C5" />
      <path d="M16.5 17.8H27.5M16.5 21.8H27.5M16.5 29.8H27.5" stroke="#16735B" strokeWidth="1.85" strokeLinecap="square" />
      <path d="M16.5 25.8H27.5" stroke="#14181F" strokeWidth="1.7" strokeLinecap="square" />
      <polygon points="22,8.7 24,10.7 22,12.7 20,10.7" fill="#C84B31" />
    </svg>
  );
}

/** 3.4 qLDPC — Tanner Lattice (exact DESIGN_SPEC.md §3.4) */
export function QLdpcMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10V4.5H10M34 4.5H39.5V10M39.5 34V39.5H34M10 39.5H4.5V34" stroke="#9AA3B0" strokeWidth="1.15" strokeLinecap="square" />
      <rect x="11" y="11" width="22" height="22" stroke="#9AA3B0" strokeWidth="0.85" strokeDasharray="2 2" />
      <line x1="11" y1="22" x2="33" y2="22" stroke="#14181F" strokeWidth="1.5" />
      <line x1="22" y1="11" x2="22" y2="33" stroke="#14181F" strokeWidth="1.5" />
      <path d="M11 11L22 22L33 11M11 33L22 22L33 33" stroke="#14181F" strokeWidth="1.15" />
      <path d="M11 22V11H22" stroke="#16735B" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M22 33H33V22" stroke="#16735B" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
      <rect x="8.8" y="8.8" width="4.4" height="4.4" fill="#FFFFFF" stroke="#14181F" strokeWidth="1.6" />
      <rect x="30.8" y="8.8" width="4.4" height="4.4" fill="#FFFFFF" stroke="#14181F" strokeWidth="1.6" />
      <rect x="8.8" y="30.8" width="4.4" height="4.4" fill="#FFFFFF" stroke="#14181F" strokeWidth="1.6" />
      <rect x="30.8" y="30.8" width="4.4" height="4.4" fill="#FFFFFF" stroke="#14181F" strokeWidth="1.6" />
      <polygon points="22,7.5 25.3,11 22,14.5 18.7,11" fill="#2457C5" />
      <polygon points="22,29.5 25.3,33 22,36.5 18.7,33" fill="#2457C5" />
      <rect x="8.3" y="19.3" width="5.4" height="5.4" fill="#C84B31" />
      <rect x="30.3" y="19.3" width="5.4" height="5.4" fill="#C84B31" />
      <polygon points="22,18.2 25.8,22 22,25.8 18.2,22" fill="#14181F" />
      <rect x="20.6" y="20.6" width="2.8" height="2.8" fill="#16735B" />
    </svg>
  );
}

/** 3.5 SolidState — Periodic Li+ Channel (exact DESIGN_SPEC.md §3.5) */
export function SolidStateMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10V4.5H10M34 4.5H39.5V10M39.5 34V39.5H34M10 39.5H4.5V34" stroke="#9AA3B0" strokeWidth="1.15" strokeLinecap="square" />
      <path d="M22 8.5V21.5M22 21.5L10.5 28.5M22 21.5L33.5 28.5" stroke="#9AA3B0" strokeWidth="0.9" strokeDasharray="1.8 2" />
      <path d="M22 8.5L33.5 15V28.5L22 35L10.5 28.5V15L22 8.5Z" stroke="#14181F" strokeWidth="1.8" strokeLinejoin="miter" />
      <path d="M10.5 15L22 21.5L33.5 15M22 21.5V35" stroke="#14181F" strokeWidth="1.15" strokeLinejoin="miter" />
      <line x1="8.5" y1="29.6" x2="34.5" y2="14.2" stroke="#16735B" strokeWidth="2.1" strokeLinecap="square" />
      <polygon points="36.8,12.8 31.3,13.4 33.7,17.2" fill="#16735B" />
      <polygon points="22,16.8 26.7,21.5 22,26.2 17.3,21.5" fill="#FAF9F6" stroke="#C84B31" strokeWidth="1.75" />
      <circle cx="22" cy="21.5" r="2.1" fill="#16735B" />
      <polygon points="13.8,24.2 16,26.4 13.8,28.6 11.6,26.4" fill="#2457C5" />
      <polygon points="29.6,14.8 31.8,17 29.6,19.2 27.4,17" fill="#2457C5" />
      <rect x="20.9" y="7.4" width="2.2" height="2.2" fill="#14181F" />
      <rect x="20.9" y="33.9" width="2.2" height="2.2" fill="#14181F" />
    </svg>
  );
}

/** 3.6 DualFast — Fast-Weight Loop + Sparse Attention Bridge */
export function DualFastMark({ size = 40, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10V4.5H10M34 4.5H39.5V10M39.5 34V39.5H34M10 39.5H4.5V34" stroke="#9AA3B0" strokeWidth="1.15" strokeLinecap="square" />
      <rect x="10" y="10" width="24" height="24" stroke="#14181F" strokeWidth="1.75" />
      <line x1="10" y1="22" x2="34" y2="22" stroke="#9AA3B0" strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1="22" y1="10" x2="22" y2="34" stroke="#9AA3B0" strokeWidth="0.9" strokeDasharray="2 2" />
      <path d="M14.5 29.5V14.5H29.5" stroke="#16735B" strokeWidth="2.1" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M29.5 14.5V29.5H14.5" stroke="#2457C5" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="29.5,11.6 32.4,14.5 29.5,17.4 26.6,14.5" fill="#16735B" />
      <polygon points="14.5,26.6 17.4,29.5 14.5,32.4 11.6,29.5" fill="#2457C5" />
      <rect x="19.3" y="19.3" width="5.4" height="5.4" fill="#FAF9F6" stroke="#C84B31" strokeWidth="1.6" />
      <rect x="21" y="21" width="2" height="2" fill="#14181F" />
    </svg>
  );
}

export function ProjectMark({ mark, size = 40, className }: { mark: MarkId; size?: number; className?: string }) {
  switch (mark) {
    case 'thermoab':
      return <ThermoAbMark size={size} className={className} />;
    case 'qldpc':
      return <QLdpcMark size={size} className={className} />;
    case 'thermorna':
      return <ThermoRnaMark size={size} className={className} />;
    case 'thermoidp':
      return <ThermoIdpMark size={size} className={className} />;
    case 'solidstate':
      return <SolidStateMark size={size} className={className} />;
    case 'dualfast':
      return <DualFastMark size={size} className={className} />;
  }
}

export function LightbulbIcon({ size = 16 }: { size?: number }) {
  return (
    <svg className="info-svg" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5.75 11.1C5.75 10.05 5.15 9.42 4.55 8.68C3.95 7.94 3.6 7.08 3.6 6.1C3.6 3.65 5.55 1.75 8 1.75C10.45 1.75 12.4 3.65 12.4 6.1C12.4 7.08 12.05 7.94 11.45 8.68C10.85 9.42 10.25 10.05 10.25 11.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="5.85" y1="11.35" x2="10.15" y2="11.35" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="6.35" y1="13.05" x2="9.65" y2="13.05" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="7.1" y1="14.55" x2="8.9" y2="14.55" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ArchiveIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.25 1.75H9.55L12.75 4.95V14.25H3.25V1.75Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="miter"
      />
      <path d="M9.35 1.9V5.1H12.55" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="miter" />
      <path
        d="M6.2 3.7H7.5M7.5 5.3H8.8M6.2 6.9H7.5M7.5 8.5H8.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      <rect
        x="6.1"
        y="10.05"
        width="2.8"
        height="2.45"
        rx="0.4"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function PaperIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.25 1.75H9.55L12.75 4.95V14.25H3.25V1.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      <path d="M9.35 1.9V5.1H12.55" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="miter" />
      <line x1="5.4" y1="7.7" x2="10.6" y2="7.7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      <line x1="5.4" y1="10.1" x2="10.6" y2="10.1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      <line x1="5.4" y1="12.2" x2="8.6" y2="12.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  );
}

export function FilterFunnelIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.25 3.25H13.75L9.45 8.2V12.6L6.55 13.75V8.2L2.25 3.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ChevronDownIcon({ size = 11, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 4.25L6 7.75L9.5 4.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CheckSmallIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
    </svg>
  );
}

export function OrcidIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="5.4" cy="5.2" r="0.7" fill="currentColor" />
      <line x1="5.4" y1="6.8" x2="5.4" y2="10.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      <path
        d="M7.6 10.8V6.8H9.2C10.5 6.8 11.3 7.55 11.3 8.8C11.3 10.05 10.5 10.8 9.2 10.8H7.6Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.92.64-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.96-.65.07-.64.07-.64 1.06.08 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.26-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.22 2.53.11 2.79.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.73.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
    </svg>
  );
}

export function PypiIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.6L13.6 4.7V11.3L8 14.4L2.4 11.3V4.7L8 1.6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="miter" />
      <path d="M2.4 4.7L8 7.8L13.6 4.7M8 7.8V14.4" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  );
}

export function ZenodoDocIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.5" y="1.75" width="11" height="12.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <line x1="5" y1="5.5" x2="11" y2="5.5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="5" y1="8.2" x2="11" y2="8.2" stroke="currentColor" strokeWidth="1.2" />
      <line x1="5" y1="10.9" x2="9" y2="10.9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function XLogoIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function ClipboardIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M10.5 5.5V3.5C10.5 2.7 9.8 2 9 2H3.5C2.7 2 2 2.7 2 3.5V9C2 9.8 2.7 10.5 3.5 10.5H5.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="#81C9A8" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
