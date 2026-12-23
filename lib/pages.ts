import { practicePages, servicePages } from "./dental";
import { medicalOrganizationPages, medicalPracticePages, medicalServicePages, medicalSpecialtyPages } from "./medical";
import type { DentalPage } from "./types";
import type { Extras } from "./extras";

export type Section = "dental" | "medical";
export type PageModule = { page: DentalPage; extras: Extras };

const dental: PageModule[] = [...servicePages, ...practicePages];
const medical: PageModule[] = [...medicalServicePages, ...medicalSpecialtyPages, ...medicalPracticePages, ...medicalOrganizationPages];

/** Every page under /dental/<page>: six services, then the practice types. */
export const allPages: DentalPage[] = dental.map((m) => m.page);
/** Every page under /medical/<page>. */
export const allMedicalPages: DentalPage[] = medical.map((m) => m.page);

/** Find a page's content by its URL slug within a section (slugs can repeat across sections). */
export const getPage = (slug: string, section: Section = "dental") =>
  (section === "medical" ? medical : dental).find((m) => m.page.slug === slug);
