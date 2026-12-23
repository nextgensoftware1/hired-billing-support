import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "HBS Videos | Medical & Dental Billing Insights",
  description:
    "Watch Hired Billing Support videos about medical billing, dental revenue cycle management, practice operations and healthcare support.",
  alternates: { canonical: "/videos" },
  openGraph: {
    title: "HBS Videos | Medical & Dental Billing Insights",
    description: "Video insights from Hired Billing Support for medical and dental practices.",
    url: `${SITE_URL}/videos`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HBS Videos | Medical & Dental Billing Insights",
    description: "Video insights from Hired Billing Support for medical and dental practices.",
  },
};

export default function VideosPage() {
  return (
    <section style={{ maxWidth: 1120, margin: "0 auto", padding: "88px 24px" }}>
      <p style={{ marginBottom: 12, fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>HBS video library</p>
      <h1 style={{ maxWidth: 820, fontSize: "clamp(38px, 6vw, 68px)", lineHeight: 1.05, fontWeight: 650, letterSpacing: "-0.04em" }}>Healthcare billing insights, in video.</h1>
      <p style={{ maxWidth: 700, marginTop: 24, fontSize: 19, lineHeight: 1.7 }}>
        Explore HBS updates and educational videos covering medical billing, dental billing,
        revenue cycle management and day-to-day practice support.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}>
        <a style={{ display: "inline-flex", borderRadius: 999, background: "#0A1628", color: "white", padding: "13px 23px", fontWeight: 650 }} href="https://www.youtube.com/@HBS-DSO" target="_blank" rel="noopener noreferrer">Subscribe to HBS on YouTube</a>
        <a style={{ display: "inline-flex", borderRadius: 999, border: "1px solid currentColor", padding: "13px 23px", fontWeight: 650 }} href="https://www.youtube.com/@HBS-DSO/shorts" target="_blank" rel="noopener noreferrer">Watch HBS Shorts</a>
      </div>
      <p style={{ maxWidth: 720, marginTop: 48, fontSize: 14, lineHeight: 1.8, opacity: 0.75 }}>
        Individual videos will be featured on their matching service and specialty pages after
        their verified YouTube video links are mapped to the relevant topics. This avoids showing
        unrelated clips or publishing incorrect video metadata.
      </p>
      <p style={{ marginTop: 28 }}><Link href="/medical" style={{ textDecoration: "underline" }}>Explore medical billing services</Link> <span style={{ padding: "0 10px" }}>·</span> <Link href="/dental" style={{ textDecoration: "underline" }}>Explore dental billing services</Link></p>
    </section>
  );
}
