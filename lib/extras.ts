import type { Item } from "./types";

/**
 * Per-page design extras for the 11 sub-pages: the animated hero panel, the
 * "AI with humans" rows, the extra FAQ groups, and how each page is laid out.
 *
 * CONFIRM BEFORE LAUNCH: every AI row must describe what HBS really does today,
 * with tools covered by a signed BAA. Remove any row that isn't true yet.
 */

export type PanelRow = { label: string; value: string; tone?: "ok" | "bad" | "plain" };
export type HeroPanel =
  | { kind: "list"; title: string; caption: string; rows: PanelRow[] }
  | { kind: "bars"; title: string; caption: string; bars: { label: string; before: number; after: number }[] };

export type AiRow = { task: string; ai: string; human: string };

export type Extras = {
  panel: HeroPanel;
  ai: { heading: string; intro: string; rows: AiRow[] };
  /** Extra FAQ groups. The page's existing four questions become the first group. */
  faqFirstGroup: string;
  faqMore: { name: string; items: Item[] }[];
  dayStyle: "tabs" | "rows";
  proofStrip: boolean;
  layout: "a" | "b";
};
