import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/dental/pages";
import { extras } from "@/lib/dental/extras";
import { company, cta, SITE_URL } from "@/lib/dental/site";
import { dentalSoftware, orthoSoftware } from "@/lib/dental/software";
import CentrepieceView from "@/components/dental/centrepieces";
import HeroPanel from "@/components/dental/HeroPanel";
import DayTabs from "@/components/dental/hub/DayTabs";
import { AiTable, Close, FaqGroups, ProofStrip } from "@/components/dental/blocks";
import { Breadcrumbs, Checklist, DayToDay, ProofBlock, QuoteSection, Related, SectionHead, SoftwareStrip, Steps } from "@/components/dental/sections";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in lib/services.ts and lib/practices.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPage((await params).slug);
  if (!p) return {};
  const url = `/dental/${p.slug}`;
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
      images: [{ url: "/og/dental.png", width: 1200, height: 630, alt: p.h1 }],
    },
  };
}

const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#00745C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function DentalSubPage({ params }: Props) {
  const p = getPage((await params).slug);
  if (!p) notFound();
  const x = extras[p.slug];

  const url = `${SITE_URL}/dental/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Dental", item: `${SITE_URL}/dental` },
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
          audienceType: p.kind === "practice" ? `${p.name} dental practices` : "Dental practices",
        },
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  const software = p.slug === "orthodontics" ? [...dentalSoftware, ...orthoSoftware] : dentalSoftware;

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
          <CentrepieceView id={p.centrepiece.id} />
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
    software: <SoftwareStrip key="software" items={software} />,
    proof: p.proof.length ? <div key="proof">{p.proof.map((pr, i) => <ProofBlock key={i} proof={pr} />)}</div> : null,
  };
  const order: (keyof typeof S)[] =
    x.layout === "a"
      ? ["quote", "day", "centre", "ai", "checklist", "stats", "software", "proof", "steps"]
      : ["quote", "centre", "day", "checklist", "ai", "steps", "stats", "proof", "software"];

  return (
    <div className="dental-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Dental", href: "/dental" }, { name: p.name }]} />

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
    </div>
  );
}
