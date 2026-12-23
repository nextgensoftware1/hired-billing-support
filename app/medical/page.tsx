import { jsonLd as serializeJsonLd } from "@/lib/security/jsonld";
// Medical main page: https://hiredbillingsupport.com/medical
// Words on this page: lib/medical/medical-main-page.ts
import HermaVideo from "@/components/medical/HermaVideo";
import type { Metadata } from "next";
import Link from "next/link";
import { medicalHub as hub } from "@/lib/medical/medical-main-page";
import { company, cta, medicalOrganizations, medicalPracticeTypes, medicalSpecialties, SITE_URL } from "@/lib/site";
import { medicalSoftware } from "@/lib/software";
import HeroBoard from "@/components/hub/HeroBoard";
import DayTabs from "@/components/hub/DayTabs";
import MedicalBento from "@/components/hub/MedicalBento";
import SavingsCalculator from "@/components/hub/SavingsCalculator";
import { AiTable, Close, FaqGroups } from "@/components/blocks";
import { SoftwareStrip } from "@/components/sections";

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: "/medical" },
  openGraph: {
    type: "website",
    url: "/medical",
    title: hub.metaTitle,
    description: hub.metaDescription,
    siteName: company.name,
    images: [{ url: "/og/medical.png", width: 1200, height: 630, alt: hub.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: hub.metaTitle,
    description: hub.metaDescription,
    images: ["/og/medical.png"],
  },
};

const Icon = ({ name }: { name: "call" | "chair" | "report" }) => (
  <span className="hub-hero__icon" aria-hidden="true">
    {name === "call" && <svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3l9 16H3z" /><path d="M12 10v4M12 17v.5" /></svg>}
    {name === "chair" && <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="9" cy="7" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 8l4 4M21 8l-4 4" /></svg>}
    {name === "report" && <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="13" r="8" /><path d="M12 9v4.5l3 2M9 2.5h6" /></svg>}
  </span>
);

export default function MedicalHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Medical", item: `${SITE_URL}/medical` },
        ],
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/medical#service`,
        name: "Medical billing, RCM and practice support",
        serviceType: "medical billing services",
        description: hub.metaDescription,
        url: `${SITE_URL}/medical`,
        areaServed: { "@type": "Country", name: "United States" },
        audience: { "@type": "BusinessAudience", audienceType: "Medical practices" },
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <div className="hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hub-hero">
        <div className="wrap hub-hero__grid">
          <div className="hub-hero__copy">
            <h1 className="hub-hero__title">{hub.h1}</h1>
            <p className="hub-hero__meanwhile">Meanwhile:</p>
            <ul className="hub-hero__list">
              {hub.meanwhile.map((m) => (
                <li key={m.text}><Icon name={m.icon} />{m.text}</li>
              ))}
            </ul>
            <p className="hub-hero__claim">{hub.introStrong}</p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <Link href={cta.hire.href} className="btn btn--secondary btn--lg">{cta.hire.label}</Link>
            </div>
          </div>
          <HeroBoard tasks={hub.board.tasks} title={hub.board.title} />
        </div>
      </section>

      {/* 1b. Results strip */}
      <aside className="proof-strip" aria-label="Results across HBS medical clients">
        <div className="wrap proof-strip__inner">
          <p className="proof-strip__who">{hub.results.who}</p>
          <ul className="proof-strip__nums">
            {hub.results.items.map((r) => (
              <li key={r.short}><strong>{r.value}</strong> {r.short}</li>
            ))}
          </ul>
          <a href="#stories" className="proof-strip__link">Hear from our clients</a>
        </div>
      </aside>

      {/* 2. EHRs */}
      <SoftwareStrip items={medicalSoftware} heading="Works inside the EHR you already use" />

      {/* 3. A normal day */}
      <section className="hub-day" id="day">
        <div className="wrap">
          <DayTabs rows={hub.day.rows} heading={hub.day.heading} />
        </div>
      </section>

      {/* 4. Services */}
      <section className="hub-services">
        <div className="wrap">
          <div className="hub-services__head">
            <h2>{hub.services.heading}</h2>
            <p>{hub.services.sub}</p>
          </div>
          <MedicalBento />
        </div>
      </section>

      {/* 5. AI with humans */}
      <AiTable heading={hub.ai.heading} intro={hub.ai.intro} rows={hub.ai.rows} privacy={hub.ai.privacy} />

      {/* 6. Client voices */}
      <HermaVideo intro="A psychiatric nurse practitioner who works with HBS, in her own words." />

      <section id="stories" className="hub-voices" aria-labelledby="voices-heading">
        <div className="wrap">
          <h2 id="voices-heading">In their words</h2>
          <ul className="hub-voices__grid">
            {hub.testimonials.map((t) => (
              <li key={t.name}>
                <figure className="hub-voices__card">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="hub-voices__more"><Link href="/case-study">Read their stories</Link></p>
        </div>
      </section>

      {/* 7. Hire vs HBS */}
      <section className="hub-calc">
        <div className="wrap">
          <p className="hub-calc__context">Hiring a biller or MA means recruiting, training, and covering every sick day and resignation. Here&apos;s what that costs compared with HBS.</p>
          <SavingsCalculator />
        </div>
      </section>

      {/* 8. Specialties and practice types */}
      <section id="who-we-serve" className="hub-types hub-serve" aria-labelledby="serve-heading">
        <div className="wrap">
          <h2 id="serve-heading">Who we serve</h2>
          <p className="hub-serve__intro">The same team, set up for the rules of your specialty and the way your organization runs.</p>
          <div className="hub-serve__grid">
            {[
              { name: "Specialties", links: medicalSpecialties },
              { name: "Practices", links: medicalPracticeTypes },
              { name: "Organizations", links: medicalOrganizations },
            ].map((g) => (
              <div key={g.name}>
                <h3>{g.name}</h3>
                <ul>{g.links.map((s) => <li key={s.href}><Link href={s.href}>{s.name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <FaqGroups heading={hub.faq.heading} groups={hub.faq.groups} />

      {/* 10. Close */}
      <Close {...hub.cta} />
    </div>
  );
}
