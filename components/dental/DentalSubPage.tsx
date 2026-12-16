import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
export function dentalMetadata(slug: string, section: "medical" | "dental" = "medical"): Metadata {
 const m = getPage(slug, section);
 return m ? { title: m.page.metaTitle, description: m.page.metaDescription, alternates: { canonical: `/${section}/${slug}` } } : {};
}
export default function DentalSubPage() { return null; }
