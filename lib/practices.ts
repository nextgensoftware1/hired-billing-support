import { practicePages } from "./dental";
import type { DentalPage } from "./types";

/** The dental practice-type pages. Content: lib/dental/pages/<page-name>.ts */
export const practices: DentalPage[] = practicePages.map((m) => m.page);
