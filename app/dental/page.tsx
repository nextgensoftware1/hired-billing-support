// Dental main page: https://hiredbillingsupport.com/dental
// Words on this page: lib/dental/dental-main-page.ts

import type { Metadata } from "next";
import Link from "next/link";
import { hub, ruthVideo } from "@/lib/dental/dental-main-page";
import { practiceLinks, company, cta, SITE_URL } from "@/lib/site";
import { dentalSoftware } from "@/lib/software";
import RuthVideo from "@/components/RuthVideo";
import HeroBoard from "@/components/hub/HeroBoard";
import DayTabs from "@/components/hub/DayTabs";
import ServiceBento from "@/components/hub/ServiceBento";
import SavingsCalculator from "@/components/hub/SavingsCalculator";
import AiWithHuman from "@/components/hub/AiWithHuman";
import { SoftwareStrip } from "@/components/sections";

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: "/dental" },
  openGraph: {
    type: "website",
    url: "/dental",
    title: hub.metaTitle,
    description: hub.metaDescription,
    siteName: company.name,
    images: [{ url: "/og/dental.png", width: 1200, height: 630, alt: hub.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: hub.metaTitle,
    description: hub.metaDescription,
    images: ["/og/dental.png"],
  },
};

const hasUnresolvedPlaceholder = (text: string) => /\[[^\]]+\]/.test(text);

export default function DentalHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Dental", item: `${SITE_URL}/dental` },
        ],
      },
      ...(ruthVideo.youtubeId && ruthVideo.uploadDate
        ? [
            {
              "@type": "VideoObject",
              name: ruthVideo.title,
              description: ruthVideo.description,
              thumbnailUrl: `${SITE_URL}${ruthVideo.thumbnail}`,
              uploadDate: ruthVideo.uploadDate,
              ...(ruthVideo.duration ? { duration: ruthVideo.duration } : {}),
              embedUrl: `https://www.youtube-nocookie.com/embed/${ruthVideo.youtubeId}`,
              transcript: ruthVideo.transcript,
            },
          ]
        : []),
    ],
  };

  return (
    <div className="hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Hero: the sticky note that gets handled */}
      <section className="hub-hero">
        <div className="wrap hub-hero__grid">
          <div className="hub-hero__copy">
            <h1 className="hub-hero__title">{hub.h1}</h1>
            <p className="hub-hero__meanwhile">Meanwhile:</p>
            <ul className="hub-hero__list">
              {hub.meanwhile.map((m) => (
                <li key={m.text}>
                  <span className="hub-hero__icon" aria-hidden="true">
                    {m.icon === "call" && (
                      <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6.6 3.5l2.6 3.2-1.6 2.6a12 12 0 0 0 7.1 7.1l2.6-1.6 3.2 2.6-1.4 3.1c-8.5-.4-15.3-7.2-15.7-15.7z" /><path d="M15 3l6 6M21 3l-6 6" /></svg>
                    )}
                    {m.icon === "chair" && (
                      <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="13" r="8" /><path d="M12 9v4.5l3 2M9 2.5h6" /></svg>
                    )}
                    {m.icon === "report" && (
                      <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 2.5h8.5L19 7v14.5H6z" /><path d="M14 2.5V7h5M9 12h7M9 16h7" /></svg>
                    )}
                  </span>
                  {m.text}
                </li>
              ))}
            </ul>
            <p className="hub-hero__claim">{hub.introStrong}</p>
            <div className="btn-row">
              <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
              <Link href={cta.hire.href} className="btn btn--secondary btn--lg">{cta.hire.label}</Link>
            </div>
          </div>
          <HeroBoard />
        </div>
      </section>

      {/* 1b. Proof strip: Dr. Ruth's results, seen before anyone scrolls far */}
      <aside className="proof-strip" aria-label="Results for one of our dental clients">
        <div className="wrap proof-strip__inner">
          <p className="proof-strip__who">For Dr. Ruth&apos;s practice</p>
          <ul className="proof-strip__nums">
            {ruthVideo.results.map((r) => (
              <li key={r.label}><strong>{r.value}</strong> {r.short}</li>
            ))}
          </ul>
          <a href="#dr-ruth" className="proof-strip__link">Watch her story</a>
        </div>
      </aside>

      {/* 2. Software, right under the hero: "will this work with our system?" */}
      <SoftwareStrip items={dentalSoftware} heading="Works inside the software you already use" />

      {/* 3. A normal day, interactive */}
      <section className="hub-day" id="day">
        <div className="wrap">
          <DayTabs rows={hub.day.rows} heading={hub.day.heading} />
        </div>
      </section>

      {/* 4. Services */}
      <section className="hub-services">
        <div className="wrap">
          <div className="hub-services__head">
            <h2>{hub.services.heading}</h2>
            <p>{hub.services.sub}</p>
          </div>
          <ServiceBento />
        </div>
      </section>

      {/* 4b. AI with humans */}
      <AiWithHuman />

      {/* 5. Dr. Ruth */}
      <section id="dr-ruth" className="hub-ruth" aria-labelledby="ruth-heading">
        <div className="wrap hub-ruth__grid">
          <div className="hub-ruth__video"><RuthVideo /></div>
          <div className="hub-ruth__text">
            <h2 id="ruth-heading" className="visually-hidden">Hear it from a dentist</h2>
            <blockquote className="hub-ruth__quote">“{ruthVideo.quote}”</blockquote>
            <div className="hub-ruth__who">
              {/* Replace with <Image> of Dr. Ruth (square, at least 160 × 160) */}
              <div className="hub-ruth__photo" aria-hidden="true">DR</div>
              <div>
                <p className="hub-ruth__name">{ruthVideo.name}</p>
                <p className="hub-ruth__practice">{ruthVideo.practice}</p>
              </div>
            </div>
            {!hasUnresolvedPlaceholder(ruthVideo.whatWeDo) && (
              <p className="hub-ruth__what">{ruthVideo.whatWeDo}</p>
            )}
            {!hasUnresolvedPlaceholder(ruthVideo.transcript) && (
              <details className="hub-ruth__transcript">
                <summary>Read the transcript</summary>
                <p>{ruthVideo.transcript}</p>
              </details>
            )}
          </div>
        </div>
        <div className="wrap">
          <dl className="hub-ruth__results">
            {ruthVideo.results.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          {!hasUnresolvedPlaceholder(ruthVideo.resultsNote) && (
            <p className="hub-ruth__note">{ruthVideo.resultsNote}</p>
          )}
          <div className="hub-ruth__next">
            <p>Practices that know what they&apos;re doing don&apos;t carry the back office alone. <strong>Your practice can be our next success story.</strong></p>
            <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
          </div>
        </div>
      </section>

      {/* 6. Numbers (removed from the hub: Dr. Ruth's results above carry the proof.
             The general figures in hub.stats can return once real averages exist.) */}

      {/* 7. Hire vs HBS */}
      <section className="hub-calc">
        <div className="wrap">
          <p className="hub-calc__context">{hub.reframe.text}</p>
          <SavingsCalculator />
          <ul className="hub-calc__points">
            {hub.reframe.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </div>
      </section>

      {/* 8. Practice types */}
      <section id="practice-types" className="hub-types">
        <div className="wrap hub-types__grid">
          <h2>Every office is busy in its own way</h2>
          <ul>
            {practiceLinks.map((p) => (
              <li key={p.href}><Link href={p.href}>{p.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. FAQ: visible text, grouped */}
      <section className="hub-faq" aria-labelledby="faq-heading">
        <div className="wrap hub-faq__grid">
          <div className="hub-faq__side">
            <h2 id="faq-heading">{hub.faq.heading}</h2>
            <p>Can&apos;t find your question? <Link href={cta.audit.href}>Ask us during your free audit</Link>.</p>
          </div>
          <div>
            {hub.faq.groups.map((g) => (
              <div key={g.name} className="hub-faq__group">
                <h3 className="hub-faq__groupname">{g.name}</h3>
                {g.items.filter((f) => !hasUnresolvedPlaceholder(f.text)).map((f, i) => (
                  <details key={f.title} className="hub-faq__item" open={g === hub.faq.groups[0] && i === 0}>
                    <summary>{f.title}</summary>
                    <p>{f.text}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Close */}
      <section className="hub-close">
        <div className="wrap">
          <h2>{hub.cta.heading}</h2>
          <p>{hub.cta.text}</p>
          <div className="btn-row">
            <Link href={cta.audit.href} className="btn btn--primary btn--lg">{cta.audit.label}</Link>
            <Link href={cta.hire.href} className="btn btn--light btn--lg">{cta.hire.label}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
