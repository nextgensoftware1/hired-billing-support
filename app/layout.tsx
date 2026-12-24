
import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./practice-growth/fonts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { company, SITE_URL } from "@/lib/site";
import HBSChatbot from "@/components/HBSChatbot";
import CookieBanner from "@/components/compliance/CookieBanner";
import ConsentGatedScript from "@/components/compliance/ConsentGatedScript";
import { jsonLd } from "@/lib/security/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Medical & Dental Billing, RCM and Practice Support | HBS",
    template: "%s | Hired Billing Support",
  },
  description:
    "Hired Billing Support helps medical and dental practices with billing, revenue cycle management, AR follow-up, denial management, credentialing and virtual practice support.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.ico" },
  verification: {
    google: "RQQ6UOrzrNeTqxdWvalYqgMBbGP0hnxR_OxmVJjjzYE",
  },
  openGraph: {
    type: "website",
    siteName: company.name,
    url: "/",
    title: "Medical & Dental Billing, RCM and Practice Support | HBS",
    description:
      "Medical and dental billing, revenue cycle management, AR recovery, credentialing and virtual practice support from Hired Billing Support.",
    images: [
      {
        url: "/social-sharing-banner.png",
        width: 1200,
        height: 630,
        alt: "Hired Billing Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical & Dental Billing, RCM and Practice Support | HBS",
    description:
      "Medical and dental billing, revenue cycle management, AR recovery, credentialing and virtual practice support.",
    images: ["/social-sharing-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: company.email,
  telephone: company.salesPhone,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postal,
    addressCountry: company.address.country,
  },
  // Add your real profile URLs
  sameAs: ["https://www.youtube.com/@HBS-DSO"],
};

const ahrefsKey = process.env.NEXT_PUBLIC_AHREFS_KEY;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(organization),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <HBSChatbot />
        <CookieBanner />
        {ahrefsKey ? (
          <ConsentGatedScript
            category="analytics"
            src="https://analytics.ahrefs.com/analytics.js"
            attrs={{ "data-key": ahrefsKey }}
          />
        ) : null}
      </body>
    </html>
  );
}
