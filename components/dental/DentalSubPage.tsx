import { jsonLd as serializeJsonLd } from "@/lib/security/jsonld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import { company, cta, SITE_URL } from "@/lib/site";
import { dentalSoftware, medicalSoftware, orthoSoftware } from "@/lib/software";
import type { Section } from "@/lib/pages";
import CentrepieceView from "@/components/centrepieces";
import HeroPanel from "@/components/HeroPanel";
import DayTabs from "@/components/hub/DayTabs";
import { AiTable, Close, FaqGroups, ProofStrip } from "@/components/blocks";
import { Breadcrumbs, Checklist, DayToDay, ProofBlock, QuoteSection, Related, SectionHead, SoftwareStrip, Steps } from "@/components/sections";

/**
 * The shared layout for every dental sub-page.
 * Used by Dental and Medical. Each page has its own folder (app/<section>/<page>/page.tsx)
 * and its own content file (lib/<section>/pages/<page-name>.ts). This file only arranges the sections.
 */

/** Title, description, canonical and Open Graph tags for one page */
export function dentalMetadata(slug: string, section: Section = "dental"): Metadata {
  const m = getPage(slug, section);
  if (!m) return {};
  const p = m.page;
  const url = `/${section}/${p.slug}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: p.metaTitle,
      description: p.metaDescription,
      siteName: company.name,
      images: [{ url: `/og/${section}.png`, width: 1200, height: 630, alt: p.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [`/og/${section}.png`],
    },
  };
}

const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#00745C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function DentalSubPage({ slug, section = "dental" }: { slug: string; section?: Section }) {
  const m = getPage(slug, section);
  if (!m) notFound();
  const p = m.page;
  const x = m.extras;

  const url = `${SITE_URL}/${section}/${p.slug}`;
  const sectionName = section === "medical" ? "Medical" : "Dental";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: sectionName, item: `${SITE_URL}/${section}` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.h1,
        serviceType: p.keyword,
        description: p.metaDescription,
        url,
        areaServed: { "@type": "Country", name: "United States" },
        audience: {
          "@type": "BusinessAudience",
          audienceType: p.kind === "practice" ? `${p.name} ${section} practices` : `${sectionName} practices`,
        },
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  const software = section === "medical" ? medicalSoftware : p.slug === "orthodontics" ? [...dentalSoftware, ...orthoSoftware] : dentalSoftware;

  /* ---- sections, arranged differently per page (layout "a" or "b") ---- */
  const S = {
    quote: p.quote ? <QuoteSection key="quote" {...p.quote} /> : null,
    day:
      x.dayStyle === "tabs" ? (
        <section key="day" className="hub-day">
          <div className="wrap">
            <DayTabs rows={p.dayToDay.rows} heading={p.dayToDay.heading} />
          </div>
        </section>
      ) : (
        <DayToDay key="day" {...p.dayToDay} tint={!p.quote} />
      ),
    centre: (
      <section key="centre" className={`section section--lg${p.centrepiece.white ? " section--white" : ""}`}>
        <div className="wrap">
          <SectionHead heading={p.centrepiece.heading} sub={p.centrepiece.sub} />
          <CentrepieceView id={p.centrepiece.id} data={p.centrepiece.data} />
        </div>
      </section>
    ),
    ai: <AiTable key="ai" heading={x.ai.heading} intro={x.ai.intro} rows={x.ai.rows} />,
    checklist: <Checklist key="checklist" {...p.checklist} />,
    steps: p.steps ? <Steps key="steps" {...p.steps} /> : null,
    stats: (
      <section key="stats" className="hub-numbers" aria-labelledby="numbers-heading">
        <div className="wrap">
          <h2 id="numbers-heading" className="hub-numbers__heading">{p.stats.heading}</h2>
          <dl className="hub-numbers__grid">
            {p.stats.items.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="hub-numbers__note">{p.stats.note}</p>
        </div>
      </section>
    ),
    software: <SoftwareStrip key="software" items={software} heading={section === "medical" ? "Works inside the EHR you already use" : undefined} />,
    proof: p.proof.length ? <div key="proof">{p.proof.map((pr, i) => <ProofBlock key={i} proof={pr} />)}</div> : null,
  };
  const order: (keyof typeof S)[] =
    x.layout === "a"
      ? ["quote", "day", "centre", "ai", "checklist", "stats", "software", "proof", "steps"]
      : ["quote", "centre", "day", "checklist", "ai", "steps", "stats", "proof", "software"];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: sectionName, href: `/${section}` }, { name: p.name }]} />

      <section className="hub-hero sub-hero">
        <div className="wrap hub-hero__grid">
          <div className="hub-hero__copy">
            <h1 className="sub-hero__title">{p.h1}</h1>
            <p className="sub-hero__intro">{p.intro}</p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <Link href={cta.hire.href} className="btn btn--secondary btn--lg">{cta.hire.label}</Link>
            </div>
            <div className="sub-hero__included">
              <h2>{p.includedTitle}</h2>
              <ul>
                {p.included.map((i) => <li key={i}><Tick />{i}</li>)}
              </ul>
            </div>
          </div>
          <HeroPanel panel={x.panel} />
        </div>
      </section>

      {x.proofStrip && <ProofStrip />}

      {order.map((k) => S[k])}

      <FaqGroups
        heading={p.faq.heading}
        groups={[{ name: x.faqFirstGroup, items: p.faq.items }, ...x.faqMore]}
      />
      <Related heading={p.related.heading} links={p.related.links} reviewedBy={p.reviewedBy} />
      <Close {...p.cta} />
    </>
  );
}
