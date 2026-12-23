import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import type { DayRow, DentalPage, Item, Proof, Stat } from "@/lib/types";
import { cta } from "@/lib/site";
import RuthVideo from "@/components/RuthVideo";

const Tick = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#00876B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CircleTick = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#F2EDE3" />
    <path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#00876B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Ctas() {
  return (
    <div className="btn-row">
      <Link href={cta.audit.href} className="btn btn--primary">{cta.audit.label}</Link>
      <Link href={cta.hire.href} className="btn btn--secondary">{cta.hire.label}</Link>
    </div>
  );
}

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="wrap crumbs">
      <ol>
        {trail.map((c, i) => (
          <li key={c.name} style={{ display: "flex", gap: 8 }}>
            {i > 0 && <span aria-hidden="true">›</span>}
            {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Hero({ p }: { p: DentalPage }) {
  return (
    <section className="wrap hero">
      <div className="hero__main">
        <p className="label">{p.eyebrow}</p>
        <h1>{p.h1}</h1>
        <p className="hero__intro">{p.intro}</p>
        <Ctas />
      </div>
      <aside className="card hero__side" aria-labelledby="included-title">
        <h2 id="included-title">{p.includedTitle}</h2>
        <ul className="ticks">
          {p.included.map((x) => (
            <li key={x}><Tick />{x}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

export function QuoteSection({ quote, by, text }: { quote: string; by: string; text: string }) {
  return (
    <section className="section section--peach">
      <div className="wrap">
        <figure className="quote" style={{ margin: 0 }}>
          <blockquote>“{quote}”</blockquote>
          <figcaption>{by}</figcaption>
        </figure>
        <p className="quote__text">{text}</p>
      </div>
    </section>
  );
}

/** The day-to-day section: real moments in the office, and what changes with HBS */
export function DayToDay({ label, heading, rows, tint = true }: { label: string; heading: string; rows: DayRow[]; tint?: boolean }) {
  return (
    <section className={`section section--lg${tint ? " section--peach" : ""}`}>
      <div className="wrap">
        <p className="label label--warm">{label}</p>
        <h2 className="h2">{heading}</h2>
        <ol className="day">
          {rows.map((r) => (
            <li key={r.when} className="day__row">
              <p className="day__when">{r.when}</p>
              <div className="day__now">
                <p className="day__tag day__tag--now">What happens now</p>
                <p>{r.now}</p>
              </div>
              <div className="day__fix">
                <p className="day__tag day__tag--fix">With HBS</p>
                <p>{r.withHbs}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Results band for verified client figures. */
export function StatsBand({ heading, items, note }: { heading: string; items: Stat[]; note: string }) {
  return (
    <section className="stats" aria-labelledby="stats-heading">
      <div className="wrap">
        <h2 id="stats-heading" className="stats__heading">{heading}</h2>
        <dl className="stats__grid">
          {items.map((s) => (
            <div key={s.label} className="stats__item">
              <dt className="stats__label">{s.label}</dt>
              <dd className="stats__value">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="stats__note">{note}</p>
      </div>
    </section>
  );
}

/**
 * "Works inside your software" strip. Logos with a file in /public/logos show
 * as images; the rest are listed by name underneath.
 */
export function SoftwareStrip({ items, heading = "Works inside the software you already use" }: { items: readonly { slug: string; name: string; height?: number; logo?: string }[]; heading?: string }) {
  const logoFor = (slug: string) => {
    for (const ext of ["svg", "png", "webp"]) {
      if (fs.existsSync(path.join(process.cwd(), "public", "logos", `${slug}.${ext}`))) return `/logos/${slug}.${ext}`;
    }
    return null;
  };
  const withLogo = items.map((s) => ({ ...s, src: s.logo ?? logoFor(s.slug) })).filter((s) => s.src);
  const logoSlugs = new Set(withLogo.map((s) => s.slug));
  const nameOnly = items.filter((s) => !logoSlugs.has(s.slug)).map((s) => s.name);
  return (
    <section className="software" aria-labelledby="software-heading">
      <div className="wrap">
        <h2 id="software-heading" className="software__heading">{heading}</h2>
        {withLogo.length > 0 && (
          <ul className="software__list">
            {withLogo.map((s) => (
              <li key={s.slug} className="software__item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src!} alt={s.name} style={{ height: s.height ?? 36 }} loading="lazy" />
              </li>
            ))}
          </ul>
        )}
        {withLogo.length === 0 ? (
          <>
            <ul className="software__list">
              {items.map((s) => (
                <li key={s.slug} className="software__item"><span className="software__name">{s.name}</span></li>
              ))}
            </ul>
            <p className="software__note">And most other systems. Ask us if yours isn&apos;t listed.</p>
          </>
        ) : (
          nameOnly.length > 0 && (
            <p className="software__note">Also {nameOnly.join(", ")}, and most other systems.</p>
          )
        )}
      </div>
    </section>
  );
}

export function SectionHead({ label, heading, sub }: { label?: string; heading: string; sub?: string }) {
  return (
    <>
      {label && <p className="label">{label}</p>}
      <h2 className={`h2${sub ? " h2--tight" : ""}`}>{heading}</h2>
      {sub && <p className="sub">{sub}</p>}
    </>
  );
}

export function Checklist({ label, heading, items }: { label: string; heading: string; items: Item[] }) {
  return (
    <section className="section section--lg">
      <div className="wrap">
        <SectionHead label={label} heading={heading} />
        <div className="checks">
          {items.map((it) => (
            <div key={it.title} className="check">
              <CircleTick />
              <div>
                <h3>{it.title}</h3>
                <p className="body">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead heading={heading} />
        <ol className="steps grid" style={{ ["--min" as string]: "240px" }}>
          {items.map((it, i) => (
            <li key={it.title} className="card step">
              <span className="step__n" aria-hidden="true">{i + 1}</span>
              <h3>{it.title}</h3>
              <p className="body">{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProofBlock({ proof }: { proof: Proof }) {
  if (proof.kind === "ruth") {
    return (
      <section className="section--sm">
        <div className="wrap">
          <div className="ruth">
            <div className="ruth__video"><RuthVideo /></div>
            <div className="ruth__body">
              <p className="ruth__label">{proof.label}</p>
              {/* Replace with Dr. Ruth's exact words from the video */}
              <p className="ruth__quote">“The support they gave me is priceless.”</p>
              <p className="ruth__by">Dr. Ruth Parkin-Edwin, DMD, MS · Edwin Dental Specialists</p>
              <p className="ruth__text">{proof.text}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (proof.kind === "quote") {
    return (
      <section className="section--sm">
        <div className="wrap">
          <figure className="pquote">
            <blockquote>“{proof.quote}”</blockquote>
            <figcaption>
              <strong>{proof.name}</strong>
              <span>{proof.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>
    );
  }
  return (
    <section className="section--sm">
      <div className="wrap">
        <div className="card cost">
          <p className="cost__big">50–60% less</p>
          <div className="cost__body">
            <strong>{proof.heading}</strong>
            <p className="body">
              {proof.text} <Link href={cta.costComparison} style={{ fontWeight: 600, textDecoration: "none" }}>See the full cost comparison →</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead heading={heading} />
        <div className="grid" style={{ ["--min" as string]: "440px", gap: 16 }}>
          {items.map((it) => (
            <div key={it.title} className="card faq">
              <h3>{it.title}</h3>
              <p className="body">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Related({ heading, links, reviewedBy }: { heading: string; links: { name: string; href: string }[]; reviewedBy: string }) {
  return (
    <section className="section--sm">
      <div className="wrap">
        <h2 style={{ marginBottom: 20, fontSize: 24 }}>{heading}</h2>
        <div className="related">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="card">
              {l.name}
              <span aria-hidden="true" style={{ color: "var(--signal-text)" }}>→</span>
            </Link>
          ))}
        </div>
        <p className="reviewed" style={{ marginTop: 28 }}>Reviewed by {reviewedBy}</p>
      </div>
    </section>
  );
}

export function FinalCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="wrap" style={{ paddingBlock: "40px 88px" }}>
      <div className="final">
        <h2>{heading}</h2>
        <p>{text}</p>
        <div className="btn-row">
          <Link href={cta.audit.href} className="btn btn--primary">{cta.audit.label}</Link>
          <Link href={cta.hire.href} className="btn btn--light">{cta.hire.label}</Link>
        </div>
      </div>
    </section>
  );
}
