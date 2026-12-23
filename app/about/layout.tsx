import type { ReactNode } from 'react';
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const title = "About Hired Billing Support | Healthcare Ops Partner";
const description = "Learn how HBS supports healthcare teams with embedded billing, RCM, credentialing, coding, analytics, and operations support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: `${SITE_URL}/about`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
