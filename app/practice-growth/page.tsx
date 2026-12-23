// Practice Growth page: https://hiredbillingsupport.com/practice-growth
// Words on this page: lib/practice-growth/practice-growth-content.ts

import type { Metadata } from 'next';
import './practice-growth.css';
import { fontVariables } from './fonts';
import {
  INDUSTRIES_MORE, INDUSTRIES_TOP, IN_HOUSE_VS_HBS, JOURNEY, MARQUEE, PAGE_URL, PAINS, PRICING_POINTS,
  REFERRAL_SOURCES, SEO, SERVICES, SITE, STEPS,
} from '@/lib/practice-growth/practice-growth-content';
import { Arrow, Chart, Check, INDUSTRY_ICONS, Mail, People, Phone, SERVICE_ICONS } from '@/components/practice-growth/Icons';
import RoiCalculator from '@/components/practice-growth/RoiCalculator';
import ReferralNetwork from '@/components/practice-growth/ReferralNetwork';
import Faq from '@/components/practice-growth/Faq';
import ConsultationForm from '@/components/practice-growth/ConsultationForm';
import PageEffects from '@/components/practice-growth/PageEffects';
import StructuredData from '@/components/practice-growth/StructuredData';

export const metadata: Metadata = {
  title: { absolute: SEO.title },
  description: SEO.description,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE.name,
    locale: 'en_US',
    title: SEO.ogTitle,
    description: SEO.ogDescription,
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: 'Hired Billing Support Practice Growth' }],
  },
  twitter: { card: 'summary_large_image', title: SEO.ogTitle, description: 'More patients from referrals, without more ad spend.', images: [SEO.ogImage] },
};

export const dynamic = 'force-static';


export default function PracticeGrowthPage() {
  return (
    <div className={`pg ${fontVariables}`}>
      <StructuredData />
      <PageEffects />

      {/* ===== HERO + CALCULATOR ===== */}
      <section className="hero section--dark grid-bg" aria-labelledby="hero-title">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol><li><a href={`${SITE.url}/`}>Home</a></li><li aria-current="page">Practice Growth</li></ol>
          </nav>
          <div className="hero__grid">
            <div>
              <p className="kicker">HBS Practice Growth <b>/ Healthcare referral marketing</b></p>
              <h1 id="hero-title">More patients from referrals, <em>without more ad spend.</em></h1>
              <p className="lead">
                You already pay for open caregiver hours, empty van seats and unbooked appointments. We fill them through
                healthcare referral marketing: introducing you to the discharge planners, case managers and physicians who
                refer, then answering and booking every inquiry that comes in.
              </p>
              <div className="hero__ctas">
                <a className="btn btn--signal" href="#consultation" data-track="cta_click" data-track-location="hero">Book a Free Growth Consultation <Arrow /></a>
                <a className="btn btn--ghost-dark" href="#services" data-track="cta_click" data-track-location="hero_secondary">Explore Our Services</a>
              </div>
              <ul className="proof">
                <li><Check />No ad budget needed</li>
                <li><Check />Every call answered</li>
                <li><Check />Billing handled too</li>
              </ul>
            </div>
            <RoiCalculator />
          </div>
        </div>
      </section>

      <div className="strip" aria-hidden="true">
        <div className="strip__track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      {/* ===== THREE LEVERS ===== */}
      <section className="section" aria-labelledby="levers-title">
        <div className="wrap">
          <div className="head head--center">
            <p className="kicker">01 <b>/ How your business earns more</b></p>
            <h2 id="levers-title">Three ways we grow your census, <em>under one roof.</em></h2>
          </div>
          <div className="levers">
            <article className="lever lever--key reveal">
              <div className="icon"><People /></div>
              <h3>More referral sources <span className="tag">Core</span></h3>
              <p>We introduce you to hospitals, rehab centers and physician offices in your area and book the meetings, so you become the provider they call.</p>
              <a href="#svc-referral">Referral network development →</a>
            </article>
            <article className="lever reveal" data-d="1">
              <div className="icon"><Phone /></div>
              <h3>More inquiries become patients</h3>
              <p>Coordinators answer and return calls fast, verify insurance and book the consultation before the family calls the next provider on the list.</p>
              <a href="#svc-intake">Intake &amp; scheduling →</a>
            </article>
            <article className="lever reveal" data-d="2">
              <div className="icon"><Chart /></div>
              <h3>More direct inquiries <span className="tag">Optional</span></h3>
              <p>When you want faster private-pay volume, local Google and Meta campaigns reach families searching in your service area.</p>
              <a href="#svc-acquisition">Patient acquisition →</a>
            </article>
          </div>
        </div>
      </section>

      {/* ===== NO AD SPEND ===== */}
      <section className="section section--dark" id="no-ad-spend" aria-labelledby="noads-title">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker">02 <b>/ Referral marketing</b></p>
            <h2 id="noads-title">Grow your patient count <em>without increasing ad spend.</em></h2>
            <p>Paid ads rent attention. When the budget stops, the calls stop, and many home care leads from directories go to several agencies at once.</p>
            <p>Referral marketing builds something you keep. When a discharge planner trusts your follow-through and has your direct number, new patients arrive with no cost-per-click attached. Our outreach is a flat monthly fee, with no ad budget required.</p>
            <a className="btn btn--signal" href="#consultation" data-track="cta_click" data-track-location="no_ad_spend" style={{ marginTop: 10 }}>Build my referral network <Arrow /></a>
          </div>
          <div className="vs reveal" data-d="1" role="group" aria-label="Paid advertising compared with referral marketing">
            <div className="vs__col vs__col--ads">
              <h3>Paid ads</h3>
              <dl><dt>Cost model</dt><dd>Pay per click or per lead</dd><dt>Who sends the patient</dt><dd>A search result or directory</dd><dt>The lead</dt><dd>Often shared with other providers</dd><dt>When spending stops</dt><dd>Inquiries stop</dd></dl>
            </div>
            <div className="vs__col vs__col--ref">
              <h3>Referral marketing</h3>
              <dl><dt>Cost model</dt><dd>Flat monthly fee</dd><dt>Who sends the patient</dt><dd>A professional who knows them</dd><dt>The lead</dt><dd>Comes to you directly</dd><dt>When spending stops</dt><dd>Relationships keep working</dd></dl>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEMS ===== */}
      <section className="section section--warm" aria-labelledby="problems-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker">03 <b>/ Sound familiar?</b></p>
            <h2 id="problems-title">Ready to accept more patients? <em>Most providers are.</em></h2>
            <p className="lead">A home care agency has eight caregivers trained and work for five. The hospital nearby discharges patients who need help at home every day, but its case managers already have a list, and this agency isn&apos;t on it.</p>
          </div>
          <div className="pains">
            {PAINS.map((p, i) => (
              <div key={p.title} className="pain reveal" data-d={i ? String(i) : undefined}>
                <span className="pain__n">0{i + 1}</span><strong>{p.title}</strong><span>{p.body}</span>
              </div>
            ))}
          </div>
          <p className="quote reveal">Referral sources send patients to providers they know, can reach quickly and trust to follow through. We help you become that provider.</p>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker">04 <b>/ Our services</b></p>
            <h2 id="services-title">Start with one gap. <em>Add the rest as you grow.</em></h2>
          </div>
          <div className="svcs">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.icon];
              return (
                <article key={s.id} id={s.id} className={`svc reveal${s.featured ? ' svc--featured' : ''}`} data-d={i % 2 ? '1' : undefined}>
                  {s.featured && <span className="svc__label">Core service</span>}
                  <div className="svc__top">
                    <div className="icon"><Icon /></div>
                    <h3>{s.title}{s.optional && <> <span className="tag">Optional</span></>}</h3>
                  </div>
                  <p>{s.body}</p>
                  <details>
                    <summary>What&apos;s included</summary>
                    <ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                  </details>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== WHO WE CONNECT YOU WITH ===== */}
      <section className="section section--dark" aria-labelledby="sources-title">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker">05 <b>/ Who we connect you with</b></p>
            <h2 id="sources-title">The people who decide <em>where patients go next.</em></h2>
            <p>They plan discharges on tight deadlines and must offer patients real choices. Knowing which local providers have capacity, accept the right insurance and can start quickly is part of their job.</p>
            <ul className="src-list">{REFERRAL_SOURCES.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <ReferralNetwork />
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section section--warm" id="how-it-works" aria-labelledby="process-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker">06 <b>/ How it works</b></p>
            <h2 id="process-title">From first call to new referrals <em>in five steps.</em></h2>
          </div>
          <ol className="steps" id="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}><span className="steps__n" aria-hidden="true">0{i + 1}</span><h3>{s.title}</h3><p>{s.body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="section" id="industries" aria-labelledby="industries-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker">07 <b>/ Industries we serve</b></p>
            <h2 id="industries-title">Built for providers who grow <em>through referrals.</em></h2>
          </div>
          <div className="inds-top">
            {INDUSTRIES_TOP.map((ind, i) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              return (
                <article key={ind.title} className="ind reveal" data-d={i ? String(i) : undefined} data-future-url={ind.futureUrl}>
                  <div className="icon"><Icon /></div>
                  <h3>{ind.title}</h3>
                  <p>{ind.body}</p>
                </article>
              );
            })}
          </div>
          <p className="label-mono">We also support</p>
          <ul className="inds-more">{INDUSTRIES_MORE.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      {/* ===== ACQUISITION TO COLLECTION ===== */}
      <section className="section section--dark" id="end-to-end" aria-labelledby="journey-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker">08 <b>/ From patient acquisition to payment collection</b></p>
            <h2 id="journey-title">We find the patient. <em>We collect the payment.</em></h2>
            <p className="lead">Growth agencies stop at the booking. Billing companies start after the visit. HBS already runs medical and dental billing, so new patients flow straight into a clean revenue cycle with one team and one report.</p>
          </div>
          <div className="legend" aria-hidden="true"><span><i />Practice Growth</span><span><i className="d" />Existing HBS revenue cycle services</span></div>
          <ol className="journey" aria-label="Service journey from referral development to payment collection">
            {JOURNEY.map((j) => <li key={j.label} className={j.rcm ? 'is-rcm' : undefined}><a href={j.href}>{j.label}</a></li>)}
          </ol>
        </div>
      </section>

      {/* ===== PRICING (model only; add "Plans from $X/month" once approved) ===== */}
      <section className="section section--warm" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap pricing">
          <div className="price-card reveal">
            <p className="kicker">09 <b>/ Pricing</b></p>
            <h2 id="pricing-title">Simple monthly pricing, <em>built around your goals.</em></h2>
            <ul>{PRICING_POINTS.map((p) => <li key={p}><Check />{p}</li>)}</ul>
            <a className="btn btn--ink" href="#consultation" data-track="cta_click" data-track-location="pricing">Get a custom quote <Arrow /></a>
          </div>
          <div className="table-wrap reveal" data-d="1" tabIndex={0} role="region" aria-label="Comparison table: hiring in-house vs. an HBS coordinator">
            <table>
              <caption>Hiring in-house vs. an HBS coordinator</caption>
              <thead><tr><th scope="col"><span className="sr-only">Factor</span></th><th scope="col">In-house hire</th><th scope="col">HBS</th></tr></thead>
              <tbody>
                {IN_HOUSE_VS_HBS.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td className="hl">{b}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section" id="faq" aria-labelledby="faq-title">
        <Faq />
      </section>

      {/* ===== FINAL CTA + FORM ===== */}
      <section className="section section--dark grid-bg" id="consultation" aria-labelledby="cta-title">
        <div className="wrap cta-grid">
          <div>
            <p className="kicker">11 <b>/ Free growth consultation</b></p>
            <h2 id="cta-title">Let&apos;s discuss your <em>healthcare growth goals.</em></h2>
            <p>In 30 minutes we&apos;ll review your service area, referral sources and how inquiries are handled today.</p>
            <ol className="expect">
              <li><strong>A look at your market</strong>The referral sources near you and who you&apos;re missing.</li>
              <li><strong>An intake check</strong>Where calls and inquiries are slipping through.</li>
              <li><strong>A clear next step</strong>Whether or not you work with us.</li>
            </ol>
            <ul className="contact-list">
              <li><Phone /><a href={SITE.salesPhoneHref} data-track="phone_click">{SITE.salesPhone}</a></li>
              <li><Mail /><a href={`mailto:${SITE.email}?subject=Practice%20Growth`} data-track="email_click">{SITE.email}</a></li>
            </ul>
            <p style={{ fontSize: '.82rem', color: 'var(--on-dark-mute)', borderTop: '1px solid var(--line-dark)', paddingTop: 16, marginTop: 24 }}>
              HBS provides administrative and marketing support to healthcare businesses. We are not a healthcare provider and do not pay or accept anything of value for patient referrals.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </section>

      <div className="sticky-cta" id="sticky-cta" aria-hidden="true">
        <a className="btn btn--ghost-dark" href={SITE.salesPhoneHref} data-track="phone_click" tabIndex={-1}>Call sales</a>
        <a className="btn btn--signal" href="#consultation" data-track="cta_click" data-track-location="sticky_mobile" tabIndex={-1}>Free consultation</a>
      </div>
    </div>
  );
}
