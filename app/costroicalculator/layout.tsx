import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const title = "Healthcare Cost & ROI Calculator | Hired Billing Support";
const description = "Estimate the operational cost and potential return of healthcare billing and administrative support.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/costroicalculator" },
  openGraph: { title, description, url: `${SITE_URL}/costroicalculator`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function CostROICalculatorLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
