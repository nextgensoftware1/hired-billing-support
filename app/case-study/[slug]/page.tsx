import { jsonLd as serializeJsonLd } from "@/lib/security/jsonld";
// One success story: https://hiredbillingsupport.com/case-study/<slug>
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStory, stories } from "@/lib/stories";
import { cta, SITE_URL } from "@/lib/site";
import StoryVideo from "@/components/stories/StoryVideo";
import "@/components/stories/stories.css";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getStory((await params).slug);
  if (!s) return {};
  const title = `${s.practice}: Success Story | HBS`;
  const description = `${s.headline}. ${s.person}, ${s.credentials}, on working with Hired Billing Support.`.slice(0, 158);
  const url = `${SITE_URL}/case-study/${s.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" }, twitter: { card: "summary_large_image", title, description } };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getStory((await params).slug);
  if (!s) notFound();
  const others = stories.filter((x) => x.slug !== s.slug);
  const url = `${SITE_URL}/case-study/${s.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Success stories", item: `${SITE_URL}/case-study` },
          { "@type": "ListItem", position: 3, name: s.practice, item: url },
        ],
      },
      { "@type": "Article", headline: s.headline, url, about: s.practice, publisher: { "@id": `${SITE_URL}/#organization` } },
    ],
  };

  return (
    <div className="st">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <header className={`sd-hero sd-hero--${s.tone}`}>
        <nav className="wrap st-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/case-study">Success stories</Link></li>
            <li aria-current="page">{s.practice}</li>
          </ol>
        </nav>
        <div className="wrap sd-hero__grid">
          <div>
            <p className="st-kicker">{s.practice} · {s.specialty}</p>
            <h1>{s.headline}</h1>
            <blockquote className="sd-hero__quote">“{s.lead.quote}”</blockquote>
            <p className="sd-hero__by"><strong>{s.person}, {s.credentials}</strong> {s.role}</p>
          </div>
          <div>
            {s.video?.full ? (
              <>
                <StoryVideo src={s.video.full} poster={s.video.fullPoster!} captionTrack={s.video.fullCaptions} name={s.person} initials={s.initials} caption={`${s.practice} · full story`} size="lg" />
                {s.video.transcript && (
                  <details className="sd-transcript">
                    <summary>Read the transcript</summary>
                    <p>{s.video.transcript}</p>
                  </details>
                )}
              </>
            ) : (
              <div className="sd-card" aria-hidden="true">
                <span className="sd-card__initials">{s.initials}</span>
                <span className="sd-card__name">{s.person}, {s.credentials}</span>
                <span className="sd-card__practice">{s.practice}</span>
              </div>
            )}
          </div>
        </div>
        <div className="wrap">
          <dl className="sd-facts">
            {s.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      {s.numbers && (
        <section className="st-ruth st-ruth--tight" aria-labelledby="nums-h">
          <div className="wrap">
            <h2 id="nums-h" className="sr-only">Results</h2>
            <dl className="st-ruth__nums">
              {s.numbers.map((n) => <div key={n.label}><dd>{n.value}</dd><dt>{n.label}</dt></div>)}
            </dl>
            {s.numbersNote && <p className="st-note">{s.numbersNote}</p>}
          </div>
        </section>
      )}

      <section className="sd-story" aria-label="The story">
        <div className="wrap sd-story__grid">
          <nav className="sd-story__nav" aria-label="Chapters">
            <a href="#before">Before</a>
            <a href="#what">What HBS did</a>
            <a href="#after">After</a>
          </nav>
          <div className="sd-chapters">
            <article id="before" className="sd-ch sd-ch--before">
              <p className="sd-ch__n">Before</p>
              <h2>Where the practice was stuck</h2>
              {s.before.quote && <blockquote>“{s.before.quote}”</blockquote>}
              <p>{s.before.text}</p>
            </article>
            <article id="what" className="sd-ch">
              <p className="sd-ch__n">What HBS did</p>
              <h2>How the work changed hands</h2>
              <ol className="sd-steps">
                {s.whatWeDid.map((w) => <li key={w}>{w}</li>)}
              </ol>
            </article>
            <article id="after" className="sd-ch sd-ch--after">
              <p className="sd-ch__n">After</p>
              <h2>What&apos;s different now</h2>
              <ul className="sd-after">
                {s.after.map((a) => <li key={a}>{a}</li>)}
              </ul>
              {s.voices.map((v) => (
                <blockquote key={v} className="sd-voice">“{v}”<cite>{s.person}, {s.credentials}</cite></blockquote>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className="sd-next" aria-labelledby="next-h">
        <div className="wrap sd-next__grid">
          <div>
            <h2 id="next-h">The services behind this story</h2>
            <ul className="sd-services">
              {s.services.map((x) => <li key={x.href}><Link href={x.href}>{x.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2>More stories</h2>
            <ul className="sd-others">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/case-study/${o.slug}`}>
                    <span className={`sd-others__av sd-others__av--${o.tone}`} aria-hidden="true">{o.initials}</span>
                    <span><strong>{o.practice}</strong>{o.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="st-close">
        <div className="wrap st-close__grid">
          <div>
            <h2>Want results like {s.practice}?</h2>
            <p>The free audit shows where your billing is losing money, before you decide anything.</p>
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
