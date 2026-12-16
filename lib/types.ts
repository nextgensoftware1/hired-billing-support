/**
 * Shared content model for every page under /dental.
 * Text in [square brackets] must be replaced with real facts before launch.
 */

export type Item = { title: string; text: string };

/** One moment in an office's day: what happens now, and what happens with HBS */
export type DayRow = { when: string; now: string; withHbs: string };

export type Stat = { value: string; label: string };

export type Proof =
  | { kind: "ruth"; label: string; text: string }
  | { kind: "cost"; heading: string; text: string }
  | { kind: "quote"; quote: string; name: string; role: string };

/** Data-driven centrepiece (used by the Medical pages) */
export type GenericCentre =
  | { kind: "timeline"; items: { when: string; what: string; text: string; check?: string }[]; note?: string }
  | { kind: "cards"; items: { title: string; code?: string; points: string[] }[]; note?: string }
  | { kind: "log"; items: { time: string; label: string; text: string }[]; note?: string }
  | { kind: "weights"; items: { label: string; pct: number }[]; note?: string }
  /** Two columns side by side, e.g. in-house vs HBS */
  | { kind: "compare"; a: string; b: string; /** true when neither column is "the HBS way" */ even?: boolean; items: { label: string; a: string; b: string }[]; note?: string }
  /** A pipeline of stages, left to right */
  | { kind: "flow"; items: { when: string; stage: string; text: string }[]; note?: string };

export type Centrepiece =
  // service pages
  | "iv-note"
  | "billing-attachments"
  | "ar-buckets"
  | "ppo-example"
  | "frontdesk-log"
  | "treatment-rhythm"
  // practice pages
  | "solo-hats"
  | "ortho-timeline"
  | "surgery-which-plan"
  | "dso-scorecard"
  | "pediatric-compare"
  // data-driven, content in centrepiece.data
  | "generic";

export type DentalPage = {
  kind: "service" | "practice";
  /** Which section the page belongs to. Defaults to "dental". */
  section?: "dental" | "medical";
  slug: string;
  /** Shown in the dropdown, breadcrumb and footer */
  name: string;
  /** Title tag, under 60 characters */
  metaTitle: string;
  /** Meta description, under 160 characters */
  metaDescription: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  intro: string;
  includedTitle: string;
  included: string[];
  /** Optional one-line hook from the office, shown before the day-to-day section */
  quote?: { quote: string; by: string; text: string };
  /** The core of every page: real moments from the working day, and the fix */
  dayToDay: { label: string; heading: string; rows: DayRow[] };
  centrepiece: { id: Centrepiece; label: string; heading: string; sub?: string; white?: boolean; data?: GenericCentre };
  /** Results band. Values stay as [X] until real client figures are supplied */
  stats: { heading: string; items: Stat[]; note: string };
  checklist: { label: string; heading: string; items: Item[] };
  steps?: { heading: string; items: Item[] };
  proof: Proof[];
  faq: { heading: string; items: Item[] };
  related: { heading: string; links: { name: string; href: string }[] };
  cta: { heading: string; text: string };
  reviewedBy: string;
};

/** Shown under every results band. Replace [period], and every [X] value, with real figures. */
export const STATS_NOTE = "Averages across HBS dental clients, [period].";
