import { servicePages } from "./dental";
import type { DentalPage } from "./types";

/** The six dental service pages. Content: lib/dental/pages/<page-name>.ts */
export const services: DentalPage[] = servicePages.map((m) => m.page);
