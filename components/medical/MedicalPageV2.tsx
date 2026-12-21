import Link from "next/link";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import { cta, SITE_URL } from "@/lib/site";
import { medicalSoftware } from "@/lib/software";
import { hermaOn, hermaVideo } from "@/lib/medical/videos";
import CentrepieceView from "@/components/centrepieces";
import { instruments } from "./instruments";
import { FlipDay } from "./sections";
import HermaPlayer from "./HermaPlayer";
import { TONE } from "./MedicalPage";
import type { DentalPage, Proof } from "@/lib/types";
import type { Extras } from "@/lib/extras";
import "./medical.css";
import "./medical-v2.css";

/**
 * Medical page, version 2 (preview): tighter spacing, and the middle of the page
 * as one dense "bento" grid instead of six stacked full-width sections.
 */
export default function MedicalPageV2({ slug }: { slug: string }) {
  const m = getPage(slug, "medical");
  if (!m) notFound();
  const p = m.page as DentalPage;
  const x = m.extras as Extras;
  const Instrument = instruments[slug];
  const url = `${SITE_URL}/medical/${p.slug}`;
  const showHerma = slug in hermaOn;
  const cards = p.centrepiece.data?.kind === "cards" ? p.centrepiece.data : null;
  const quote = p.proof.find((x: Proof) => x.kind === "quote") as { quote: string; name: string; role: string } | undefined;
  /** Timelines, comparisons and pipelines need the full width */
  const wide = !cards;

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
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <div className="v2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Hero, with the numbers and the testimonial built in ---------- */}
      <header className={`v2-hero v2-hero--${TONE[slug] ?? "paper"}`}>
        <nav className="wrap v2-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/medical">Medical</Link></li>
            <li aria-current="page">{p.name}</li>
          </ol>
        </nav>
        <div className="wrap v2-hero__grid">
          <div>
            <p className="v2-kicker" style={{ margin: "0 0 8px" }}>{p.eyebrow}</p>
            <h1>{p.h1}</h1>
            <p className="v2-hero__intro" style={{ margin: "16px 0 22px" }}>{p.intro}</p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <Link href={cta.hire.href} className="btn btn--secondary btn--lg v2-hero__hire">{cta.hire.label}</Link>
            </div>
            <ul className="v2-hero__inc" aria-label={p.includedTitle}>
              {p.included.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div className="v2-hero__tool">{Instrument ? <Instrument /> : null}</div>
        </div>

        <div className="wrap">
          <div className="v2-rail">
            <dl className="v2-rail__nums">
              {p.stats.items.map((s) => (
                <div key={s.label}>
                  <dd>{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
            {showHerma && (
              <a className="v2-rail__voice" href="#herma">
                <span className="v2-rail__avatar" aria-hidden="true">HT</span>
                <span>
                  <q>{hermaVideo.quote}</q>
                  <span className="v2-rail__who">{hermaVideo.name} · Watch her story ↓</span>
                </span>
              </a>
            )}
          </div>
          <p className="v2-rail__note" style={{ margin: "8px 0 0" }}>{p.stats.note}</p>
        </div>
      </header>

      {/* ---------- Problems, with the Without / With switch ---------- */}
      <div className="v2-day">
        <FlipDay kicker={p.dayToDay.label} heading={p.dayToDay.heading} rows={p.dayToDay.rows} />
      </div>

      {/* ---------- Bento: how we handle it ---------- */}
      <section className="v2-bento-wrap" aria-labelledby="how-h">
        <div className="wrap">
          <div className="v2-sechead">
            <p className="v2-kicker" style={{ margin: "0 0 8px" }}>{p.checklist.label}</p>
            <h2 id="how-h">{p.checklist.heading}</h2>
          </div>

          <div className={`v2-bento${wide ? " v2-bento--wide" : ""}`}>
            {/* Codes / centrepiece */}
            <article className={`tile tile--codes${wide ? " tile--wide" : ""}`} aria-labelledby="codes-h">
              <p className="tile__kicker">{p.centrepiece.label}</p>
              <h3 id="codes-h">{p.centrepiece.heading}</h3>
              {cards ? (
                <ul className="codes">
                  {cards.items.map((c) => (
                    <li key={c.title}>
                      <span className="codes__code">{c.code}</span>
                      <span className="codes__name">{c.title}</span>
                      <span className="codes__rule">{c.points.join(" · ")}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <CentrepieceView id={p.centrepiece.id} data={p.centrepiece.data} />
              )}
              {cards?.note && <p className="tile__note">{cards.note}</p>}
              <div className="tile__ehr">
                <p>Works inside your EHR</p>
                <ul className="ehr2">
                  {medicalSoftware.map((s) => <li key={s.name}>{s.name}</li>)}
                </ul>
              </div>
            </article>

            {/* Voice: Herma's video where set, otherwise the page's client quote */}
            {showHerma ? (
              <article className="tile tile--video" id="herma" aria-labelledby="herma-h">
                <HermaPlayer />
                <h3 id="herma-h" className="sr-only">Herma Thompson on working with HBS</h3>
                <blockquote>“{hermaVideo.quote}”</blockquote>
                <p className="tile__by"><strong>{hermaVideo.name}</strong> {hermaVideo.practice}</p>
                <details className="tile__transcript">
                  <summary>Read the transcript</summary>
                  <p>{hermaVideo.transcript}</p>
                </details>
              </article>
            ) : quote ? (
              <article className="tile tile--video tile--quote" aria-label="What a client says">
                <span className="tile__mark" aria-hidden="true">“</span>
                <blockquote>{quote.quote}</blockquote>
                <p className="tile__by"><strong>{quote.name}</strong> {quote.role}</p>
              </article>
            ) : null}

            {/* AI + people */}
            <article className="tile tile--ai" aria-labelledby="ai-h">
              <p className="tile__kicker">AI with people, not instead of them</p>
              <h3 id="ai-h">{x.ai.heading}</h3>
              <ol className="ai2">
                {x.ai.rows.map((r) => (
                  <li key={r.task}>
                    <strong>{r.task}</strong>
                    <span className="ai2__ai"><em>AI</em>{r.ai}</span>
                    <span className="ai2__hu"><em>Person</em>{r.human}</span>
                  </li>
                ))}
              </ol>
            </article>

            {/* What we handle */}
            <article className="tile tile--handles" aria-labelledby="handles-h">
              <h3 id="handles-h" className="sr-only">{p.checklist.heading}</h3>
              <ul className="hand2">
                {p.checklist.items.map((it) => (
                  <li key={it.title}>
                    <strong>{it.title}</strong>
                    <span>{it.text}</span>
                  </li>
                ))}
              </ul>
            </article>

          </div>
        </div>
      </section>

      {/* ---------- Questions + next steps ---------- */}
      <section className="v2-faq" aria-labelledby="faq-h">
        <div className="wrap v2-faq__grid">
          <div>
            <h2 id="faq-h">{p.faq.heading}</h2>
            <p className="v2-faq__ask">Not here? <Link href={cta.audit.href}>Ask during your free audit</Link>.</p>
            <p className="v2-kicker v2-faq__rel" style={{ margin: "0 0 10px" }}>{p.related.heading}</p>
            <ul className="v2-faq__links">
              {p.related.links.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.name}</Link></li>
              ))}
            </ul>
            <p className="v2-faq__rev">Reviewed by {p.reviewedBy}</p>
          </div>
          <div className="v2-faq__list">
            {[{ name: x.faqFirstGroup ?? "Common questions", items: p.faq.items }, ...(x.faqMore ?? [])].map((g) => (
              <div key={g.name}>
                <p className="v2-faq__group">{g.name}</p>
                {g.items.map((q) => (
                  <details key={q.title}>
                    <summary>{q.title}</summary>
                    <p>{q.text}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Close ---------- */}
      <section className="v2-close">
        <div className="wrap v2-close__grid">
          <div>
            <h2>{p.cta.heading}</h2>
            <p>{p.cta.text}</p>
          </div>
          <div className="btn-row">
            <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
            <Link href={cta.hire.href} className="btn btn--light btn--lg">{cta.hire.label}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
