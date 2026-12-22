// app/layout.tsx
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { DM_Serif_Display, Fraunces, Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollAnimations from './components/ScrollAnimations';
import ScrollEffects from "./components/ScrollEffects";
import ScrollToTop from './components/ScrollToTop';
import CanonicalTags from './components/CanonicalTags';
import StructuredData from './components/StructuredData';
import './globals.css';
import './accessibility.css'; // readability layer — must stay after globals.css
import HBSChatbot from "./components/HBSChatbot";
import CookieBanner from "@/components/compliance/CookieBanner";
import ConsentGatedScript from "@/components/compliance/ConsentGatedScript";
import Intro from '@/components/homepage/Intro';

// Load fonts with display: 'swap' to prevent FOIT
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: false,
});

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
  adjustFontFallback: false,
});

// Inter: wider letters, easier for older / low-vision readers (body text)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: false,
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  adjustFontFallback: false,
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  adjustFontFallback: false,
});

const organizationStructuredData: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://hiredbillingsupport.com/#organization',
  name: 'Hired Billing Support',
  url: 'https://hiredbillingsupport.com',
  logo: 'https://hiredbillingsupport.com/logo.png',
  email: 'hello@hiredbillingsupport.com',
  telephone: '+1-607-260-1528',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '30 Bridge Road',
    addressLocality: 'Nanuet',
    addressRegion: 'NY',
    postalCode: '10954',
    addressCountry: 'US',
  },
  sameAs: [
    'https://linkedin.com/company/hiredbillingsupport',
    'https://www.facebook.com/hiredbillingsupport',
    'https://www.instagram.com/hiredbillingsupport',
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hiredbillingsupport.com'),
  title: 'Medical & Dental Billing Services | Hired Billing Support',
  description: 'Embedded healthcare billing, RCM, AR, credentialing, and operations support that helps practices reduce burden and protect revenue.',
  openGraph: {
    type: 'website',
    title: 'Medical & Dental Billing Services | Hired Billing Support',
    siteName: 'Hired Billing Support',
    description: 'Embedded healthcare billing, RCM, AR, credentialing, and operations support that helps practices reduce burden and protect revenue.',
    images: [
      {
        url: 'https://hiredbillingsupport.com/social-sharing-banner.png',
        width: 1200,
        height: 630,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical & Dental Billing Services | Hired Billing Support',
    description: 'Embedded healthcare billing, RCM, AR, credentialing, and operations support that helps practices reduce burden and protect revenue.',
    images: ['https://hiredbillingsupport.com/social-sharing-banner.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce');
  if (!nonce) {
    throw new Error('Missing CSP nonce from proxy request.');
  }

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSerif.variable} ${inter.variable} ${interTight.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <meta name="google-site-verification" content="-KfvcGQaWPa3VY7i83rcCBUx_ogHYgtOfugsaaaQpRA" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="google-site-verification" content="bEr7FhMP0YqUWHkHXZwVpouZShhT_lP2H6HtYNMLXKg" />

      </head>
      <body>

        <StructuredData data={organizationStructuredData} />
        <CanonicalTags />
        <ScrollToTop />
        <Navigation />
        <div className="home-page"><Intro /></div>
        <main className="page-wrapper">
          {children}
          <ScrollAnimations />
          <ScrollEffects />
        </main>
        <Footer />
        <HBSChatbot />
        <CookieBanner />
        <ConsentGatedScript
          category="analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          attrs={{ "data-key": "gx2GJheLicBf9z+1yn2v9g" }}
        />
      </body>
    </html>
  );
}
