import type { SVGProps } from "react";

// Inline icons (no runtime icon fetches). Decorative by default.
type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

// Carries "arrow-nudge": it moves forward when its button or .group is hovered.
export const ArrowRight = ({ className = "", ...p }: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p} className={`arrow-nudge ${className}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Calendar = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6" /></svg>
);
export const Briefcase = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></svg>
);
export const ChevronDown = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>
);
export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="m5 12 5 5L20 7" /></svg>
);
export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const Phone = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
);
export const Shield = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /></svg>
);
export const Chip = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></svg>
);
export const Pulse = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M3 12h4l3-8 4 16 3-8h4" /></svg>
);
export const LinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" /></svg>
);
export const Printer = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="7" /></svg>
);
