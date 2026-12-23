import { jsonLd as serializeJsonLd } from "@/lib/security/jsonld";
// Success stories: https://hiredbillingsupport.com/case-study
// Story text: lib/stories.ts
import type { Metadata } from "next";
import Link from "next/link";
import { stories } from "@/lib/stories";
import { cta, SITE_URL } from "@/lib/site";
import { STAT_BASIS } from "@/config/company";
import { Asterisk, Footnotes } from "@/components/compliance/Asterisk";
import StoryVideo from "@/components/stories/StoryVideo";
import StoryGrid from "@/components/stories/StoryGrid";
import "@/components/stories/stories.css";

const title = "Success Stories: Dental & Medical Practices | HBS";
const description =
  "How a periodontist recovered $1.2M in unpaid claims, and how mental health and internal medicine practices took billing off their plate. In their own words.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/case-study` },
  openGraph: { title, description, url: `${SITE_URL}/case-study`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const hasVerifiedStatsPeriods =
  Boolean(STAT_BASIS.collectionsPeriod.trim()) &&
  Boolean(STAT_BASIS.arPeriod.trim()) &&
  !/\[[^\]]+\]/.test(STAT_BASIS.collectionsPeriod) &&
  !/\[[^\]]+\]/.test(STAT_BASIS.arPeriod);

export default function SuccessStories() {
  const ruth = stories[0];
  const herma = stories[1];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Success stories",
    url: `${SITE_URL}/case-study`,
    hasPart: stories.map((s) => ({ "@type": "Article", headline: s.headline, url: `${SITE_URL}/case-study/${s.slug}` })),
  };

  return (
    <div className="st">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <header className="st-hero">
        <div className="wrap st-hero__grid">
          <div>
            <p className="st-kicker">Success stories</p>
            <h1>Practices that stopped fighting their billing</h1>
            <p className="st-hero__intro">
              A periodontist, a psychiatric nurse practitioner and two internal medicine practices. Different problems, the
              same result: their teams went back to patients. Hear it from them.
            </p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <a href="#stories" className="btn btn--lg st-hero__ghost">Read the stories</a>
            </div>
          </div>
          <div className="st-hero__videos">
            <figure>
              <StoryVideo src={ruth.video!.clip!} poster={ruth.video!.clipPoster!} name={ruth.person} initials={ruth.initials} caption={ruth.practice} label={ruth.video!.clipLabel} />
              <figcaption>“HBS costs approximately 50% or 60% less.”</figcaption>
            </figure>
            <figure>
              <StoryVideo src={herma.video!.clip!} poster={herma.video!.clipPoster!} name={herma.person} initials={herma.initials} caption={herma.practice} label={herma.video!.clipLabel} />
              <figcaption>Two years with HBS, in her own words.</figcaption>
            </figure>
          </div>
        </div>
      </header>

      <section className="st-ruth" aria-labelledby="ruth-h">
        <div className="wrap">
          <div className="st-ruth__head">
            <h2 id="ruth-h">Edwin Dental Specialists, by the numbers</h2>
            <Link href={`/case-study/${ruth.slug}`}>Read Dr. Parkin-Edwin&apos;s story →</Link>
          </div>
          <dl className="st-ruth__nums">
            {ruth.numbers!.map((n) => (
              <div key={n.label}><dd>{n.value}</dd><dt>{n.label}</dt></div>
            ))}
          </dl>
          <p className="st-note">{ruth.numbersNote}</p>
        </div>
      </section>

      <section className="st-list" id="stories" aria-labelledby="list-h">
        <div className="wrap">
          <h2 id="list-h">Four practices, in their own words</h2>
          <StoryGrid stories={stories} />
        </div>
      </section>

      {hasVerifiedStatsPeriods && (
        <section className="st-avg" aria-labelledby="avg-h">
          <div className="wrap st-avg__grid">
            <h2 id="avg-h">Across all our medical clients</h2>
            <dl>
              <div><dd>+27%<Asterisk id="results" /></dd><dt>average monthly collections</dt></div>
              <div><dd>47 → 22<Asterisk id="arDays" /></dd><dt>days in AR, on average</dt></div>
              <div><dd>98%<Asterisk id="results" /></dd><dt>of claims accepted the first time</dt></div>
            </dl>
            <Footnotes ids={["results", "arDays"]} />
          </div>
        </section>
      )}

      <section className="st-close">
        <div className="wrap st-close__grid">
          <div>
            <h2>Your practice could be the next story.</h2>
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
