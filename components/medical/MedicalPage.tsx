import Link from "next/link";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import { cta, SITE_URL } from "@/lib/site";
import { medicalSoftware } from "@/lib/software";
import { hermaOn } from "@/lib/medical/videos";
import CentrepieceView from "@/components/centrepieces";
import { Close, FaqGroups } from "@/components/blocks";
import { Breadcrumbs, Related, Steps } from "@/components/sections";
import MedicalSoftwareStrip from "@/components/medical/MedicalSoftwareStrip";
import { instruments } from "./instruments";
import { AiLanes, ChatDay, FlipDay, Handles, NumbersBand } from "./sections";
import HermaVideo from "./HermaVideo";
import "./medical.css";

export { dentalMetadata as medicalMetadata } from "@/components/dental/DentalSubPage";

/**
 * Layout for every Medical sub-page (services, specialties, practices, organizations).
 * The content lives in lib/medical/pages/<page-name>.ts. What makes each page look
 * different: its own hero tool (instruments/index.tsx), the hero colour below,
 * the way its day-to-day section is shown, and the order of the sections.
 */

/** Hero colour per page, so neighbouring pages don't look alike */
export const TONE: Record<string, "ink" | "mint" | "paper"> = {
  mips: "ink", credentialing: "ink", cardiology: "ink", neurology: "ink", "medical-groups": "ink",
  "mso-and-billing-companies": "ink", payers: "ink", "ar-denial-management": "ink",
  psychiatry: "mint", "ob-gyn": "mint", "care-coordination": "mint", "small-practices": "mint", "virtual-medical-assistants": "mint",
};

export default function MedicalPage({ slug }: { slug: string }) {
  const m = getPage(slug, "medical");
  if (!m) notFound();
  const p = m.page;
  const x = m.extras;
  const Instrument = instruments[slug];
  const tone = TONE[slug] ?? "paper";
  const url = `${SITE_URL}/medical/${p.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Medical", item: `${SITE_URL}/medical` },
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
        audience: { "@type": "BusinessAudience", audienceType: p.kind === "practice" ? p.name : "Medical practices" },
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  const S: Record<string, React.ReactNode> = {
    pull: p.quote ? (
      <section key="pull" className="mx-pull">
        <div className="wrap">
          <blockquote>
            <p>“{p.quote.quote}”</p>
            <footer>{p.quote.by.replace(/^—\s*/, "")}</footer>
          </blockquote>
          <p className="mx-pull__text">{p.quote.text}</p>
        </div>
      </section>
    ) : null,
    day:
      x.dayStyle === "tabs" ? (
        <ChatDay key="day" kicker={p.dayToDay.label} heading={p.dayToDay.heading} rows={p.dayToDay.rows} />
      ) : (
        <FlipDay key="day" kicker={p.dayToDay.label} heading={p.dayToDay.heading} rows={p.dayToDay.rows} />
      ),
    centre: (
      <section key="centre" className={`mx-centre${p.centrepiece.white ? " mx-centre--white" : ""}`} aria-labelledby="centre-h">
        <div className="wrap">
          <p className="mx-kicker">{p.centrepiece.label}</p>
          <h2 id="centre-h">{p.centrepiece.heading}</h2>
          {p.centrepiece.sub && <p className="mx-centre__sub">{p.centrepiece.sub}</p>}
          <CentrepieceView id={p.centrepiece.id} data={p.centrepiece.data} />
        </div>
      </section>
    ),
    ai: <AiLanes key="ai" heading={x.ai.heading} intro={x.ai.intro} rows={x.ai.rows} />,
    handles: <Handles key="handles" kicker={p.checklist.label} heading={p.checklist.heading} items={p.checklist.items} />,
    steps: p.steps ? <Steps key="steps" {...p.steps} /> : null,
    nums: <NumbersBand key="nums" {...p.stats} />,
    software: <MedicalSoftwareStrip key="software" items={medicalSoftware} heading="Works inside the EHR you already use" />,
    proof:
      slug in hermaOn ? (
        <HermaVideo key="proof" intro={hermaOn[slug]} />
      ) : p.proof.length && p.proof[0].kind === "quote" ? (
        <section key="proof" className="mx-voice">
          <div className="wrap">
            <figure>
              <blockquote>“{p.proof[0].quote}”</blockquote>
              <figcaption><strong>{p.proof[0].name}</strong> {p.proof[0].role}</figcaption>
            </figure>
          </div>
        </section>
      ) : null,
  };

  const order =
    x.layout === "a"
      ? ["day", "proof", "centre", "ai", "nums", "handles", "pull", "software", "steps"]
      : ["pull", "centre", "day", "nums", "handles", "ai", "proof", "steps", "software"];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`mx-hero mx-hero--${tone}`}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Medical", href: "/medical" }, { name: p.name }]} />
        <section className="wrap mx-hero__grid" aria-labelledby="page-h1">
          <div className="mx-hero__copy">
            <p className="mx-kicker">{p.eyebrow}</p>
            <h1 id="page-h1">{p.h1}</h1>
            <p className="mx-hero__intro">{p.intro}</p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <Link href={cta.hire.href} className="btn btn--secondary btn--lg mx-hero__hire">{cta.hire.label}</Link>
            </div>
            <div className="mx-hero__inc">
              <h2>{p.includedTitle}</h2>
             <ul>
  {p.included.map((item: string) => (
    <li key={item}>{item}</li>
  ))}
</ul>
            </div>
          </div>
          <div className="mx-hero__tool">{Instrument ? <Instrument /> : null}</div>
        </section>
      </div>

      {order.map((k) => S[k])}

      <FaqGroups
        heading={p.faq.heading}
        groups={[{ name: x.faqFirstGroup ?? "Common questions", items: p.faq.items }, ...(x.faqMore ?? [])]}
      />
      <Related heading={p.related.heading} links={p.related.links} reviewedBy={p.reviewedBy} />
      <Close heading={p.cta.heading} text={p.cta.text} />
    </>
  );
}
