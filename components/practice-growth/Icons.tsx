import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true } as const;

export const Check = (p: P) => <svg {...base} strokeWidth={2.4} {...p}><path d="M20 6 9 17l-5-5" /></svg>;
export const Arrow = (p: P) => <svg {...base} strokeWidth={2.2} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Menu = (p: P) => <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const Phone = (p: P) => <svg {...base} {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>;
export const Mail = (p: P) => <svg {...base} {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>;
export const Warn = (p: P) => <svg {...base} {...p}><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>;
export const People = (p: P) => <svg {...base} {...p}><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2 .8-3.6 2-4.5 2.2.3 4 2.2 4 4.5" /></svg>;
export const Chart = (p: P) => <svg {...base} {...p}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></svg>;
export const Building = (p: P) => <svg {...base} {...p}><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" /></svg>;
export const Calendar = (p: P) => <svg {...base} {...p}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M8 2v4M16 2v4M3 10h18M8 15h3" /></svg>;
export const Person = (p: P) => <svg {...base} {...p}><circle cx="12" cy="7" r="4" /><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" /></svg>;
export const HomeCare = (p: P) => <svg {...base} strokeWidth={1.9} {...p}><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M12 18s-3-1.8-3-4a1.7 1.7 0 0 1 3-1.1A1.7 1.7 0 0 1 15 14c0 2.2-3 4-3 4z" /></svg>;
export const HomeHealth = (p: P) => <svg {...base} strokeWidth={1.9} {...p}><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M12 11v6M9 14h6" /></svg>;
export const Van = (p: P) => <svg {...base} strokeWidth={1.9} {...p}><rect x="2" y="7" width="15" height="10" rx="1" /><path d="M17 10h3l2 3v4h-5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;

export const SERVICE_ICONS = { building: Building, calendar: Calendar, person: Person, chart: Chart };
export const INDUSTRY_ICONS = { homeCare: HomeCare, homeHealth: HomeHealth, van: Van };
