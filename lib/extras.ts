import type { Item } from "./types";

export type AiRow = {
  task: string;
  ai: string;
  human: string;
};

export type PanelRow = {
  label: string;
  value: string;
  tone: "ok" | "bad" | "plain";
};

export type ExtrasPanel =
  | {
      kind: "list";
      title: string;
      caption: string;
      rows: PanelRow[];
    }
  | {
      kind: "bars";
      title: string;
      caption: string;
      bars: {
        label: string;
        before: number;
        after: number;
      }[];
    };

export type Extras = {
  ai: {
    heading: string;
    intro: string;
    rows: AiRow[];
  };
  panel?: ExtrasPanel;
  faqFirstGroup?: string;
  faqMore?: { name: string; items: Item[] }[];
  dayStyle?: "tabs" | "rows";
  proofStrip?: boolean;
  layout?: "a" | "b";
};
