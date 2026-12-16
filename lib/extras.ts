import type { Item } from "./types";
export type AiRow = { task: string; ai: string; human: string };
export type Extras = { ai: { heading: string; intro: string; rows: AiRow[] }; faqFirstGroup?: string; faqMore?: { name: string; items: Item[] }[]; dayStyle?: "tabs" | "rows"; proofStrip?: boolean; layout?: "a" | "b" };
