import Link from "next/link";
import { getMedicalPage } from "@/lib/medical";
import { cta } from "@/lib/dental/site";
import type { GenericCentre } from "@/lib/medical/types";

function GenericCentrepiece({ data }: { data?: GenericCentre }) {
  if (!data) return null;
  if (data.kind === "timeline" || data.kind === "flow") {
    return <ol className="medical-centre__timeline">{data.items.map((item, i) => (
      <li key={i}><span>{item.when}</span><h3>{"what" in item ? item.what : item.stage}</h3><p>{item.text}</p>{"check" in item && item.check && <small>We check: {item.check}</small>}</li>
    ))}</ol>;
  }
  if (data.kind === "cards") return <div className="medical-centre__grid">{data.items.map((item, i) => <article className="card" key={i}><h3>{item.title}</h3>{item.code && <strong>{item.code}</strong>}<ul>{item.points.map((point, j) => <li key={j}>{point}</li>)}</ul></article>)}</div>;
  if (data.kind === "log") return <div className="medical-centre__grid">{data.items.map((item, i) => <article className="card" key={i}><span>{item.time}</span><h3>{item.label}</h3><p>{item.text}</p></article>)}</div>;
  if (data.kind === "weights") return <div className="medical-centre__weights">{data.items.map((item, i) => <div key={i}><span>{item.label}</span><strong>{item.pct}%</strong><div><i style={{ width: `${Math.max(0, Math.min(100, item.pct))}%` }} /></div></div>)}</div>;
  if (data.kind === "compare") return <div className="medical-centre__compare"><div className="medical-centre__compare-head"><strong>{data.a}</strong><strong>{data.b}</strong></div>{data.items.map((item, i) => <div className="medical-centre__compare-row" key={i}><b>{item.label}</b><p>{item.a}</p><p>{item.b}</p></div>)}</div>;
  return null;
}

export default function MedicalSubPage({ slug }: { slug: string }) {
  const page = getMedicalPage(slug);
  if (!page) return null;
  return <main className="medical-subpage">
    <nav className="wrap crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/medical">Medical</Link></li><li aria-current="page">{page.name}</li></ol></nav>
    <section className="wrap hero">
      <div className="hero__main"><p className="label">{page.eyebrow}</p><h1>{page.h1}</h1><p className="hero__intro">{page.intro}</p><div className="btn-row"><Link className="btn btn--primary" href={cta.audit.href}>{cta.audit.label}</Link><Link className="btn btn--secondary" href={cta.hire.href}>{cta.hire.label}</Link></div></div>
      <aside className="card hero__side"><h2>{page.includedTitle}</h2><ul className="ticks">{page.included.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></aside>
    </section>
    {page.quote && <section className="section section--peach"><div className="wrap quote"><blockquote>“{page.quote.quote}”</blockquote><figcaption>{page.quote.by}</figcaption><p className="quote__text">{page.quote.text}</p></div></section>}
    <section className="section" id="day-to-day"><div className="wrap"><p className="label">{page.dayToDay.label}</p><h2 className="h2">{page.dayToDay.heading}</h2><div className="medical-day-grid">{page.dayToDay.rows.map((row) => <article className="card" key={row.when}><span>{row.when}</span><div><b>Without HBS</b><p>{row.now}</p></div><div><b>With HBS</b><p>{row.withHbs}</p></div></article>)}</div></div></section>
    <section className="section section--peach"><div className="wrap"><p className="label">{page.centrepiece.label}</p><h2 className="h2">{page.centrepiece.heading}</h2>{page.centrepiece.sub && <p className="sub">{page.centrepiece.sub}</p>}<GenericCentrepiece data={page.centrepiece.data} /></div></section>
    <section className="section"><div className="wrap"><p className="label">Results</p><h2 className="h2">{page.stats.heading}</h2><div className="medical-stats">{page.stats.items.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div><p className="note">{page.stats.note}</p></div></section>
    <section className="section section--white"><div className="wrap"><p className="label">{page.checklist.label}</p><h2 className="h2">{page.checklist.heading}</h2><div className="medical-check-grid">{page.checklist.items.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    {page.steps && <section className="section"><div className="wrap"><h2 className="h2">{page.steps.heading}</h2><div className="medical-step-grid">{page.steps.items.map((item, i) => <article className="card" key={item.title}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>}
    {page.proof.length > 0 && <section className="section section--peach"><div className="wrap"><h2 className="h2">What this looks like in practice</h2><div className="medical-proof-grid">{page.proof.map((item, i) => <article className="card" key={i}>{item.kind === "quote" ? <><blockquote>“{item.quote}”</blockquote><b>{item.name}</b><p>{item.role}</p></> : <><h3>{item.kind === "ruth" ? item.label : item.heading}</h3><p>{item.text}</p></>}</article>)}</div></div></section>}
    <section className="section"><div className="wrap"><h2 className="h2">{page.faq.heading}</h2><div className="medical-faq">{page.faq.items.map((item) => <details key={item.title}><summary>{item.title}</summary><p>{item.text}</p></details>)}</div></div></section>
    <section className="section section--peach"><div className="wrap"><h2 className="h2">{page.related.heading}</h2><div className="medical-related">{page.related.links.map((item) => <Link key={item.href} href={item.href}>{item.name} →</Link>)}</div></div></section>
    <section className="hub-close"><div className="wrap"><h2>{page.cta.heading}</h2><p>{page.cta.text}</p><div className="btn-row"><Link className="btn btn--primary" href={cta.audit.href}>{cta.audit.label}</Link><Link className="btn btn--light" href={cta.hire.href}>{cta.hire.label}</Link></div></div></section>
  </main>;
}
