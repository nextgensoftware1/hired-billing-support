import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
export function dentalMetadata(slug: string, section: "medical" | "dental" = "medical"): Metadata {
 const m = getPage(slug, section);
 if (!m) return {};
 const url = `/${section}/${slug}`;
 return {
  title: m.page.metaTitle,
  description: m.page.metaDescription,
  alternates: { canonical: url },
  openGraph: {
   type: "website",
   url,
   title: m.page.metaTitle,
   description: m.page.metaDescription,
   siteName: "Hired Billing Support",
   images: ["/social-sharing-banner.png"],
  },
  twitter: {
   card: "summary_large_image",
   title: m.page.metaTitle,
   description: m.page.metaDescription,
   images: ["/social-sharing-banner.png"],
  },
 };
}
export default function DentalSubPage() { return null; }
