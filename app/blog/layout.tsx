import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const title = "Healthcare Billing & Practice Operations Blog | HBS";
const description = "Insights on medical billing, revenue cycle management, AR recovery, denials, credentialing and healthcare operations.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: `${SITE_URL}/blog`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
