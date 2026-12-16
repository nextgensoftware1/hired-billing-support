import { medicalServicePages, medicalSpecialtyPages, medicalPracticePages, medicalOrganizationPages } from "./medical";
export function getPage(slug: string, section: "medical" | "dental" = "medical") {
 if (section !== "medical") return null;
 const modules = [...medicalServicePages, ...medicalSpecialtyPages, ...medicalPracticePages, ...medicalOrganizationPages] as { page: any; extras: any }[];
 return modules.find((m) => m.page.slug === slug) ?? null;
}
