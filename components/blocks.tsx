import Link from "next/link";
import type { Item } from "@/lib/types";
import type { AiRow } from "@/lib/extras";
import { ruthVideo } from "@/lib/dental/dental-main-page";
import { cta } from "@/lib/site";

/** Grouped FAQ. Answers are visible text inside <details>, which Google indexes. */
export function FaqGroups({ heading, groups, id = "faq" }: { heading: string; groups: { name: string; items: Item[] }[]; id?: string }) {
  return (
    <section className="hub-faq" aria-labelledby={`${id}-heading`}>
      <div className="wrap hub-faq__grid">
        <div className="hub-faq__side">
          <h2 id={`${id}-heading`}>{heading}</h2>
          <p>
            Can&apos;t find your question? <Link href={cta.audit.href}>Ask us during your free audit</Link>.
          </p>
        </div>
        <div>
          {groups.map((g, gi) => {
            const items = g.items.filter((item) => !/\[[^\]]+\]/.test(item.text));
            if (items.length === 0) return null;
            return (
              <div key={g.name} className="hub-faq__group">
                <h3 className="hub-faq__groupname">{g.name}</h3>
                {items.map((f, i) => (
                  <details key={f.title} className="hub-faq__item" open={gi === 0 && i === 0}>
                    <summary>{f.title}</summary>
                    <p>{f.text}</p>
                  </details>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** "AI with humans" table: each job as AI's first pass, then the person who acts. */
export function AiTable({ heading, intro, rows, privacy }: { heading: string; intro?: string; rows: AiRow[]; privacy?: string }) {
  return (
    <section className="hub-ai" aria-labelledby="ai-heading">
      <div className="wrap">
        <div className="hub-ai__head">
          <h2 id="ai-heading">{heading}</h2>
          <p>
            {intro ??
              "We use AI where it's fast and reliable: reading, sorting and checking. A trained person checks its work, makes every decision, and talks to every patient and payer."}
          </p>
        </div>
        <div className="hub-ai__table" role="table" aria-label="How AI and people share the work">
          <div className="hub-ai__row hub-ai__row--head" role="row">
            <span role="columnheader">The job</span>
            <span role="columnheader"><span className="who who--ai">AI</span> First pass</span>
            <span role="columnheader"><span className="who who--human">HBS</span> Your person</span>
          </div>
          {rows.map((r) => (
            <div key={r.task} className="hub-ai__row" role="row">
              <span role="rowheader" className="hub-ai__task">{r.task}</span>
              <span role="cell" className="hub-ai__ai">{r.ai}</span>
              <span role="cell" className="hub-ai__human">{r.human}</span>
            </div>
          ))}
        </div>
        <p className="hub-ai__privacy">
          {privacy ?? "Patient data stays inside HIPAA-compliant systems covered by a signed BAA. AI tools never train on your patients' information."}
        </p>
      </div>
    </section>
  );
}

/** Dr. Ruth's results in one line. Links to her video on /dental. */
export function ProofStrip({ href = "/dental#dr-ruth" }: { href?: string }) {
  return (
    <aside className="proof-strip" aria-label="Results for one of our dental clients">
      <div className="wrap proof-strip__inner">
        <p className="proof-strip__who">For Dr. Ruth&apos;s practice</p>
        <ul className="proof-strip__nums">
          {ruthVideo.results.map((r) => (
            <li key={r.label}><strong>{r.value}</strong> {r.short}</li>
          ))}
        </ul>
        <Link href={href} className="proof-strip__link">Watch her story</Link>
      </div>
    </aside>
  );
}

/** Closing call to action, full width. */
export function Close({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="hub-close">
      <div className="wrap">
        <h2>{heading}</h2>
        <p>{text}</p>
        <div className="btn-row">
          <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
          <Link href={cta.hire.href} className="btn btn--light btn--lg">{cta.hire.label}</Link>
        </div>
      </div>
    </section>
  );
}
