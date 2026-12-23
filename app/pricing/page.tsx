import { jsonLd as serializeJsonLd } from "@/lib/security/jsonld";
// Pricing: https://hiredbillingsupport.com/pricing
// Rates, plans and FAQ text: lib/pricing.ts
import type { Metadata } from "next";
import Link from "next/link";
import { faq, growth, rcm } from "@/lib/pricing";
import { cta, SITE_URL } from "@/lib/site";
import { RcmCalculator, RoleList, TeamCalculator } from "@/components/pricing/PricingTools";
import StoryVideo from "@/components/stories/StoryVideo";
import "@/components/stories/stories.css";
import "@/components/pricing/pricing.css";

const title = "Pricing: Billing Staff from $7/hr, RCM at 5% | HBS";
const description =
  "Remote billing, coding and front-desk specialists from $7 to $12 an hour, or complete RCM at 5% of collections. Same rates for dental and medical practices.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: { title, description, url: `${SITE_URL}/pricing`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Medical and dental billing support",
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: [
      { "@type": "Offer", name: "Remote specialist", priceSpecification: { "@type": "UnitPriceSpecification", price: 7, maxPrice: 12, priceCurrency: "USD", unitText: "hour" } },
      { "@type": "Offer", name: "Complete RCM", description: "5% of monthly collections" },
      { "@type": "Offer", name: "Practice Growth add-on", price: growth.price, priceCurrency: "USD", description: "per month" },
    ],
  };

  return (
    <div className="pr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* ---------- Hero ---------- */}
      <header className="pr-hero">
        <div className="wrap pr-hero__grid">
          <div>
            <p className="pr-kicker">Pricing for dental and medical practices</p>
            <h1>Experienced billing staff for 50–60% less than an in-house hire</h1>
            <p className="pr-hero__intro">
              Pay by the hour for a trained specialist who works inside your software, or hand us the whole revenue cycle for 5% of
              what we collect. No per-claim fees, and your rate is in writing before we start.
            </p>
            <ul className="pr-hero__ways">
              <li><a href="#roles"><strong>$7–$12</strong><span>an hour per specialist</span></a></li>
              <li><a href="#rcm"><strong>5%</strong><span>of monthly collections for complete RCM</span></a></li>
              <li><a href="#growth"><strong>$499</strong><span>a month to add Practice Growth</span></a></li>
            </ul>
          </div>
          <TeamCalculator />
        </div>
      </header>

      {/* ---------- Specialists ---------- */}
      <section className="pr-sec" id="roles" aria-labelledby="roles-h">
        <span id="dental" aria-hidden="true" />
        <div className="wrap">
          <div className="pr-sechead">
            <p className="pr-kicker">Option 1 · Hire a specialist</p>
            <h2 id="roles-h">Pick the role you need, pay only for its hours</h2>
          </div>
          <RoleList />
        </div>
      </section>

      {/* ---------- RCM ---------- */}
      <section className="pr-sec pr-sec--ink" id="rcm" aria-labelledby="rcm-h">
        <div className="wrap">
          <div className="pr-sechead">
            <p className="pr-kicker">Option 2 · Complete RCM</p>
            <h2 id="rcm-h">We run the revenue cycle. You pay 5% of what comes in.</h2>
          </div>
          <div className="pr-rcm">
            <article className="pr-plan">
              <p className="pr-plan__tag">Open less than 12 months</p>
              <h3>New practices</h3>
              <p className="pr-plan__price"><strong>5%</strong> of collections, or $200 a month per billing provider, whichever is higher</p>
              <ul>{rcm.startupIncludes.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
            <article className="pr-plan pr-plan--main">
              <p className="pr-plan__tag">Established practices</p>
              <h3>Full RCM</h3>
              <p className="pr-plan__price"><strong>5%</strong> of collections, no monthly minimum</p>
              <ul>{rcm.fullIncludes.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
            <RcmCalculator />
          </div>
        </div>
      </section>

      {/* ---------- Growth ---------- */}
      <section className="pr-sec pr-growth" id="growth" aria-labelledby="growth-h">
        <div className="wrap pr-growth__grid">
          <div>
            <p className="pr-kicker">Add-on · Practice Growth</p>
            <h2 id="growth-h">Bring in new patients while we handle the billing</h2>
            <p className="pr-growth__price"><strong>${growth.price}</strong> a month service fee</p>
            <p className="pr-note">{growth.note}</p>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/request-a-call?topic=practice-growth">Add Practice Growth</Link>
              <Link className="btn btn--secondary" href="/practice-growth">See what&apos;s included</Link>
            </div>
          </div>
          <ul className="pr-growth__list">{growth.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>

      {/* ---------- Voices ---------- */}
      <section className="pr-sec pr-voices" aria-labelledby="voices-h">
        <div className="wrap">
          <h2 id="voices-h">What it costs them, in their words</h2>
          <div className="pr-voices__grid">
            <figure>
              <StoryVideo src="/pricing/Dr_Parkin.mp4" poster="/pricing/dr-parkin-pricing-poster.jpg" name="Dr. Ruth Parkin-Edwin, DMD, MS" initials="RP" caption="Edwin Dental Specialists" label="0:19" />
              <blockquote>“HBS costs approximately 50% or 60% less than the comparable in-house staffing option we evaluated.”</blockquote>
              <figcaption><strong>Dr. Ruth Parkin-Edwin, DMD, MS</strong> Edwin Dental Specialists</figcaption>
            </figure>
            <figure>
              <StoryVideo src="/pricing/Dr_Herma.mp4" poster="/pricing/herma-pricing-poster.jpg" name="Herma Thompson, PMHNP-BC" initials="HT" caption="Thompson Mental Health" label="0:33" />
              <blockquote>“My billing is taken care of by professionals who I&apos;m able to reach out to if I need.”</blockquote>
              <figcaption><strong>Herma Thompson, PMHNP-BC</strong> Thompson Mental Health · 2 years with HBS</figcaption>
            </figure>
          </div>
          <p className="pr-voices__more"><Link href="/case-study">Read their full stories →</Link></p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pr-sec pr-faq" aria-labelledby="faq-h">
        <div className="wrap pr-faq__grid">
          <div>
            <h2 id="faq-h">Pricing questions</h2>
            <p>Still have a question? <Link href="/contact">Talk to us</Link>.</p>
          </div>
          <div>
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="st-close">
        <div className="wrap st-close__grid">
          <div>
            <h2>See your exact price in a free audit.</h2>
            <p>We review your billing, tell you which option fits, and put the price in writing.</p>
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
