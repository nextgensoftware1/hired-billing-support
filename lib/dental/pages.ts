import { practices } from "./practices";
import { services } from "./services";
import type { DentalPage } from "./types";

/** Every page under /dental/[slug]: six services, then the practice types. */
export const allPages: DentalPage[] = [...services, ...practices];

export const getPage = (slug: string) => allPages.find((p) => p.slug === slug);
