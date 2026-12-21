'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState } from 'react';

type PracticeKind = 'dental' | 'medical';

type Role = {
  id: string;
  label: string;
  short: string;
  description: string;
  rate: number;
  wage: number;
};

type SoftwareLogo = {
  name: string;
  src: string;
  height: number;
};

const dentalRoles: Role[] = [
  {
    id: 'front',
    label: 'Front desk & scheduling',
    short: 'front desk specialist',
    description: 'Calls, scheduling, reminders, check-in prep',
    rate: 7,
    wage: 18.27,
  },
  {
    id: 'verify',
    label: 'Insurance verification coordinator',
    short: 'verification coordinator',
    description: 'Eligibility, benefits breakdowns, coverage notes',
    rate: 10,
    wage: 22.08,
  },
  {
    id: 'auth',
    label: 'Prior authorization specialist',
    short: 'prior auth specialist',
    description: 'Submissions, payer follow-up, status tracking',
    rate: 10,
    wage: 22.08,
  },
  {
    id: 'ar',
    label: 'Billing, AR & denials specialist',
    short: 'billing specialist',
    description: 'Claims, posting, follow-up and appeals',
    rate: 10,
    wage: 23.32,
  },
  {
    id: 'coder',
    label: 'Dental coder',
    short: 'dental coder',
    description: 'CDT coding and claim review',
    rate: 12,
    wage: 24.59,
  },
  {
    id: 'va',
    label: 'Virtual dental assistant',
    short: 'virtual assistant',
    description: 'Charts, referrals, messages, admin tasks',
    rate: 10,
    wage: 21.97,
  },
];

const medicalRoles: Role[] = [
  {
    id: 'billing',
    label: 'Medical billing & RCM',
    short: 'medical billing specialist',
    description: 'Claims, posting, RCM and collections',
    rate: 10,
    wage: 23.32,
  },
  {
    id: 'medical-coder',
    label: 'Medical coding & audits',
    short: 'medical coder',
    description: 'CPT / ICD-10 coding and audits',
    rate: 12,
    wage: 24.59,
  },
  {
    id: 'medical-ar',
    label: 'AR & denial management',
    short: 'AR specialist',
    description: 'Old AR, denials, appeals and follow-up',
    rate: 10,
    wage: 23.32,
  },
  {
    id: 'credentialing',
    label: 'Credentialing & payer enrollment',
    short: 'credentialing specialist',
    description: 'CAQH, payer applications and revalidation',
    rate: 10,
    wage: 22.08,
  },
  {
    id: 'medical-auth',
    label: 'Prior authorization & eligibility',
    short: 'authorization specialist',
    description: 'Coverage checks, submissions and follow-up',
    rate: 10,
    wage: 22.08,
  },
  {
    id: 'mips',
    label: 'MIPS reporting',
    short: 'quality reporting specialist',
    description: 'Measure tracking, data checks and submission',
    rate: 10,
    wage: 22.08,
  },
  {
    id: 'medical-va',
    label: 'Virtual medical assistant',
    short: 'virtual medical assistant',
    description: 'Inbox, scheduling, referrals and admin tasks',
    rate: 10,
    wage: 21.97,
  },
];

const rolesByKind: Record<PracticeKind, Role[]> = {
  dental: dentalRoles,
  medical: medicalRoles,
};

const hourOptions = [20, 30, 40];

const softwareByKind: Record<
  PracticeKind,
  { eyebrow: string; description: string; logos: SoftwareLogo[] }
> = {
  dental: {
    eyebrow: 'DENTAL SOFTWARE',
    description: 'Our dental specialists already know these practice management systems',
    logos: [
      { name: 'Dentrix', src: '/assets/dental/dentrix.png', height: 30 },
      { name: 'Dentrix Ascend', src: '/assets/dental/dentrix-ascend.png', height: 50 },
      { name: 'Eaglesoft', src: '/assets/dental/eaglesoft.png', height: 46 },
      { name: 'Open Dental', src: '/assets/dental/open-dental.png', height: 40 },
      { name: 'Curve Dental', src: '/assets/dental/curve-dental.png', height: 56 },
    ],
  },
  medical: {
    eyebrow: 'MEDICAL SOFTWARE',
    description: 'Our medical specialists already know these EHR and billing systems',
    logos: [
      { name: 'eClinicalWorks', src: '/assets/medical/eclinicalworks.png', height: 26 },
      { name: 'Tebra', src: '/assets/medical/tebra.png', height: 34 },
      { name: 'AdvancedMD', src: '/assets/medical/advancedmd.png', height: 56 },
      { name: 'NextGen Healthcare', src: '/assets/medical/nextgen.png', height: 46 },
      { name: 'DrChrono', src: '/assets/medical/drchrono.png', height: 46 },
      { name: 'Practice Fusion', src: '/assets/medical/practice-fusion.png', height: 26 },
    ],
  },
};

const faqItems = [
  {
    question: 'Is pricing different for dental and medical practices?',
    answer: 'No. Dental and medical practices pay the same rates.',
  },
  {
    question: 'What is the minimum for remote staff?',
    answer:
      '20 hours per week per specialist. Rates run from $7 to $12 an hour depending on the role, and we confirm your rate in writing before work starts.',
  },
  {
    question: 'How does the RCM monthly minimum work?',
    answer:
      'Established practices pay 5% of monthly collections, with no monthly minimum. Startup practices pay 5% of collections or $200 for each billing provider, whichever is higher. Example: a startup with 2 providers collects $6,000. 5% is $300, the minimum is $400, so the fee is $400.',
  },
  {
    question: 'Can I hire one specialist without outsourcing all my billing?',
    answer:
      'Yes. Many practices keep billing in-house and add one remote specialist for AR follow-up, insurance verification or the front desk.',
  },
  {
    question: 'What do new practices get?',
    answer:
      'Practices open less than 12 months pay 5% of collections or $200 per billing provider, whichever is higher, and get 5 free payer enrollments: Medicare, Medicaid and 3 commercial payers. Payers decide approvals and timelines.',
  },
  {
    question: 'Do I need to change my software?',
    answer: 'No. Our team works inside the EHR or practice management system you already use.',
  },
  {
    question: 'Do you sign a Business Associate Agreement?',
    answer: 'Yes. We sign a BAA before our team accesses any patient information.',
  },
  {
    question: 'Are there setup fees or long contracts?',
    answer:
      'Any setup charges and the notice period are written in your proposal before you sign. Custom pricing is available depending on your staffing needs, workload and number of providers.',
  },
];

const formatMoney = (value: number) =>
  `$${Math.round(value).toLocaleString('en-US')}`;

const playMutedPreview = (video: HTMLVideoElement) => {
  video.muted = true;
  video.loop = true;
  void video.play().catch((error: unknown) => {
    console.warn('Unable to play the video preview.', error);
  });
};

const resetVideoPreview = (video: HTMLVideoElement) => {
  video.pause();
  video.currentTime = 0;
  video.loop = false;
};

const playWithSound = (video: HTMLVideoElement, clientY: number) => {
  const bounds = video.getBoundingClientRect();

  if (clientY >= bounds.bottom - 56) {
    return;
  }

  video.muted = false;
  video.loop = false;
  void video.play();
};

function CheckIcon({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={dark ? '#5FE3B3' : '#0F7A57'}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function GrowthIcon({ type }: { type: 'search' | 'social' | 'calendar' | 'site' }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </>
    ),
    social: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M4 11h16" />
      </>
    ),
    site: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 8h18M8 21h8" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}

export default function PricingPage() {
  const [kind, setKind] = useState<PracticeKind>('dental');
  const [roleId, setRoleId] = useState('front');
  const [hours, setHours] = useState(20);

  const calculation = useMemo(() => {
    const kindRoles = rolesByKind[kind];
    const selectedRole = kindRoles.find((role) => role.id === roleId) ?? kindRoles[0];
    const monthHours = (hours * 52) / 12;
    const loadedWage = hours >= 30 ? selectedRole.wage / 0.685 : selectedRole.wage / 0.8;
    const inHouse = loadedWage * monthHours;
    const hbs = selectedRole.rate * monthHours;
    const savings = inHouse - hbs;

    return {
      role: selectedRole,
      inHouse: formatMoney(inHouse),
      hbs: formatMoney(hbs),
      percentage: '50–60%',
      monthlySavings: formatMoney(savings),
      yearlySavings: formatMoney(Math.round(savings) * 12),
    };
  }, [hours, kind, roleId]);

  const displayedRoles = rolesByKind[kind];

  const selectKind = (nextKind: PracticeKind) => {
    setKind(nextKind);
    setRoleId(nextKind === 'dental' ? 'front' : 'billing');
  };

  const software = softwareByKind[kind];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="pricing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="pricing-canvas">
        <section className="pricing-hero">
          <p className="pricing-eyebrow">— PRICING · DENTAL &amp; MEDICAL</p>
          <h1>
            Experienced billing specialists for <em>around 60% less</em> than an
            in-house hire.
          </h1>
          <p>
            Your specialist joins your team, works in your software and follows your
            process. You pay for <strong>skilled hours</strong>, not recruiting,
            benefits or turnover.
          </p>
          <div className="pricing-benefit-pills">
            {['Medical & dental billing', 'Insurance & verification', 'Front-office support'].map(
              (label) => (
                <span key={label}>
                  <CheckIcon />
                  {label}
                </span>
              )
            )}
          </div>
        </section>

        <section id="dental" className="pricing-role-section">
          <div className="pricing-section-heading">
            <h2>1. Choose a role</h2>
            <div className="pricing-tabs" aria-label="Practice type">
              <button
                type="button"
                className={kind === 'dental' ? 'active' : ''}
                aria-pressed={kind === 'dental'}
                onClick={() => selectKind('dental')}
              >
                Dental practice
              </button>
              <button
                type="button"
                className={kind === 'medical' ? 'active' : ''}
                aria-pressed={kind === 'medical'}
                onClick={() => selectKind('medical')}
              >
                Medical practice
              </button>
            </div>
          </div>

          <div className="pricing-calculator">
            <div className="pricing-role-column">
              <div className="pricing-role-grid">
                {displayedRoles.map((role) => (
                  <button
                    type="button"
                    key={role.id}
                    className={`pricing-role-card${role.id === roleId ? ' selected' : ''}`}
                    aria-pressed={role.id === roleId}
                    onClick={() => setRoleId(role.id)}
                  >
                    <span className="pricing-role-label">{role.label}</span>
                    <span className="pricing-role-description">{role.description}</span>
                    <span className="pricing-role-rate">
                      ${role.rate}
                      <small> /hour</small>
                    </span>
                  </button>
                ))}
              </div>

              <div className="pricing-software-panel">
                <div className="pricing-software-heading">
                  <p>
                    <span aria-hidden="true" />
                    {software.eyebrow}
                  </p>
                  <h3>
                    Already experienced in <em>your</em> systems
                  </h3>
                  <p>
                    {software.description}, so they get up to speed in your practice
                    quickly.
                  </p>
                </div>

                <div className="pricing-software-grid">
                  {software.logos.map((logo) => (
                    <div className="pricing-software-logo" key={logo.name}>
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        width={240}
                        height={120}
                        style={{ maxHeight: `${logo.height}px` }}
                      />
                    </div>
                  ))}
                </div>

                <p className="pricing-software-footnote">
                  Using different software? Ask us on your consultation call. Product
                  names and logos belong to their owners.
                </p>
              </div>
            </div>

            <div className="pricing-savings-panel">
              <p className="pricing-savings-eyebrow">
                2. YOUR SAVINGS · {calculation.role.label.toUpperCase()}
              </p>

              <div className="pricing-hour-control">
                <span>Hours per week (minimum 20)</span>
                <div>
                  {hourOptions.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={hours === option ? 'active' : ''}
                      aria-pressed={hours === option}
                      onClick={() => setHours(option)}
                    >
                      {option} hrs
                    </button>
                  ))}
                </div>
              </div>

              <div className="pricing-cost-rows">
                <div>
                  <span>In-house hire (pay + benefits)</span>
                  <span>{calculation.inHouse}/mo</span>
                </div>
                <div>
                  <span>HBS remote specialist</span>
                  <strong>{calculation.hbs}/mo</strong>
                </div>
              </div>

              <div className="pricing-savings">
                <span>You save</span>
                <strong>{calculation.percentage}</strong>
                <p>
                  {calculation.monthlySavings} a month · {calculation.yearlySavings} a year
                </p>
              </div>

              <Link href="/hire" className="pricing-primary-button">
                Hire a {calculation.role.short}&nbsp;→
              </Link>
              <p className="pricing-disclaimer">
                Final rate is confirmed in writing based on role and workload. In-house
                cost uses the US median wage for this role (BLS, May 2025) plus employer
                benefit costs (BLS ECEC, June 2026).
              </p>
            </div>
          </div>
        </section>

        <section className="pricing-rcm-section">
          <h2>Complete RCM</h2>
          <div className="pricing-plan-grid">
            <article className="pricing-plan-card startup">
              <span className="pricing-badge">NEW PRACTICE SUPPORT</span>
              <h3>Startup practices</h3>
              <p className="pricing-plan-subtitle">For practices open less than 12 months</p>
              <div className="pricing-plan-price-block">
                <strong>5%</strong>
                <span>
                  <b>of monthly collections</b>
                  <small>or $200/month per billing provider, whichever is higher</small>
                </span>
              </div>
              <div className="pricing-enrollment">
                <p>5 free payer enrollments</p>
                <span>Medicare · Medicaid · 3 commercial payers of your choice</span>
              </div>
              <ul>
                <li><CheckIcon />Claims, posting, AR and denials</li>
                <li><CheckIcon />Insurance verification</li>
                <li><CheckIcon />Monthly revenue report</li>
              </ul>
              <Link href="/hire" className="pricing-dark-button">
                Start my practice right →
              </Link>
            </article>

            <article className="pricing-plan-card established">
              <span className="pricing-badge">ESTABLISHED PRACTICES</span>
              <div className="pricing-plan-title">
                <h3>Full revenue cycle management</h3>
                <p className="pricing-plan-subtitle">
                  One simple rate. No tiers, no per-claim fees.
                </p>
              </div>
              <div className="pricing-plan-price-block">
                <strong>5%</strong>
                <span>
                  <b>of monthly collections</b>
                  <small>No monthly minimum</small>
                </span>
              </div>
              <ul>
                <li><CheckIcon dark />Claims, posting, AR, denials and verification</li>
                <li><CheckIcon dark />Appeals and old AR recovery</li>
                <li><CheckIcon dark />Weekly AR and denial reports</li>
              </ul>
              <div className="pricing-quote-callout">
                <span>Collecting over $100,000/month?</span>
                <Link href="/free-audit">Get a custom quote →</Link>
              </div>
              <Link href="/free-audit" className="pricing-mint-button">
                Get a quote →
              </Link>
            </article>
          </div>
        </section>

        <section className="pricing-growth-plan">
          <div className="pricing-growth-content">
            <span className="pricing-badge">ADD-ON · PRACTICE GROWTH</span>
            <h3>
              Bring in new patients while we <em>handle the billing</em>
            </h3>
            <p>
              One team for your revenue and your marketing. We plan, publish and
              maintain, so your practice stays visible without adding work to your
              front desk.
            </p>
            <div className="pricing-growth-features">
              <div>
                <span><GrowthIcon type="search" /></span>
                <p><strong>SEO</strong><small>Local search and website content for your practice</small></p>
              </div>
              <div>
                <span><GrowthIcon type="social" /></span>
                <p><strong>Social media management</strong><small>Regular posts on your practice pages</small></p>
              </div>
              <div>
                <span><GrowthIcon type="calendar" /></span>
                <p><strong>Marketing plan</strong><small>A plan built around your goals and patient mix</small></p>
              </div>
              <div>
                <span><GrowthIcon type="site" /></span>
                <p><strong>Website management</strong><small>Updates, fixes and upkeep</small></p>
              </div>
            </div>
          </div>
          <div className="pricing-growth-price">
            <p>MONTHLY SERVICE FEE</p>
            <strong>$499<small> /month</small></strong>
            <span>
              Ad spend and platform or tool costs are paid directly by the practice.
              Our fee covers the work.
            </span>
            <Link href="/practice-growth" className="pricing-mint-button">
              Add to my plan →
            </Link>
          </div>
        </section>

        <section className="pricing-testimonials">
          <div className="pricing-testimonial-heading">
            <p className="pricing-eyebrow">— FROM OUR CLIENTS</p>
            <h2>Hear it from the practices we support</h2>
          </div>

          <div className="pricing-testimonial-grid">
            <figure>
              <video
                controls
                controlsList="nodownload"
                playsInline
                preload="none"
                poster="/pricing/ruth-parkin-edwin.jpg"
                src="/pricing/Dr_Parkin.mp4"
                aria-label="Dr. Ruth Parkin-Edwin on HBS cost, 19 seconds"
                onMouseEnter={(event) => playMutedPreview(event.currentTarget)}
                onMouseLeave={(event) => resetVideoPreview(event.currentTarget)}
                onClick={(event) => {
                  playWithSound(event.currentTarget, event.clientY);
                }}
              />
              <figcaption>
                <span className="pricing-badge testimonial">50–60% LESS · 0:19</span>
                <blockquote>
                  “HBS costs approximately 50% or 60% less than the comparable
                  in-house staffing option we evaluated. The HBS team responds to
                  claim-related issues within 48 hours.”
                </blockquote>
                <p>
                  <strong>Dr. Ruth Parkin-Edwin, DMD, MS</strong>
                  <br />
                  <span>Edwin Dental Specialists</span>
                </p>
              </figcaption>
            </figure>

            <figure>
              <video
                controls
                controlsList="nodownload"
                playsInline
                preload="none"
                poster="/pricing/herma-thompson.jpg"
                src="/pricing/Dr_Herma.mp4"
                aria-label="Herma Thompson on working with HBS, 33 seconds"
                onMouseEnter={(event) => playMutedPreview(event.currentTarget)}
                onMouseLeave={(event) => resetVideoPreview(event.currentTarget)}
                onClick={(event) => {
                  playWithSound(event.currentTarget, event.clientY);
                }}
              />
              <figcaption>
                <span className="pricing-badge blue">2 YEARS WITH HBS · 0:33</span>
                <blockquote>
                  “My billing is taken care of by professionals who I’m able to reach
                  out to if I need and who support me on a daily basis at a rate at
                  which is just phenomenal.”
                </blockquote>
                <p>
                  <strong>Herma Thompson, PMHNP-BC</strong>
                  <br />
                  <span>Psychiatric Nurse Practitioner · Thompson Mental Health</span>
                </p>
              </figcaption>
            </figure>
          </div>

          <Link href="/case-study" className="pricing-text-link">
            Watch their full stories →
          </Link>
        </section>

        <section className="pricing-faq">
          <h2>Pricing questions</h2>
          <div className="pricing-faq-list">
            {faqItems.map((item, index) => (
              <details key={item.question} open={index === 2}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <Link href="/request-a-call" className="pricing-text-link">
            Still have a question? Talk to us →
          </Link>
        </section>
      </div>
    </div>
  );
}
