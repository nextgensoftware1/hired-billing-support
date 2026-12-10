'use client';

import Link from 'next/link';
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

const roles: Role[] = [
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

const hourOptions = [20, 30, 40];

const formatMoney = (value: number) =>
  `$${Math.round(value).toLocaleString('en-US')}`;

export default function PricingPage() {
  const [kind, setKind] = useState<PracticeKind>('dental');
  const [roleId, setRoleId] = useState('front');
  const [hours, setHours] = useState(20);

  const calculation = useMemo(() => {
    const baseRole = roles.find((role) => role.id === roleId) ?? roles[0];
    const selectedRole =
      baseRole.id === 'coder'
        ? {
            ...baseRole,
            label: kind === 'dental' ? 'Dental coder' : 'Medical coder',
            short: kind === 'dental' ? 'dental coder' : 'medical coder',
            description:
              kind === 'dental'
                ? 'CDT coding and claim review'
                : 'CPT / ICD-10 coding and audits',
          }
        : baseRole.id === 'va'
          ? {
              ...baseRole,
              label:
                kind === 'dental'
                  ? 'Virtual dental assistant'
                  : 'Virtual medical assistant',
            }
          : baseRole;
    const monthHours = (hours * 52) / 12;
    const loadedWage = hours >= 30 ? selectedRole.wage / 0.685 : selectedRole.wage / 0.8;
    const inHouse = loadedWage * monthHours;
    const hbs = selectedRole.rate * monthHours;
    const savings = inHouse - hbs;

    return {
      role: selectedRole,
      inHouse: formatMoney(inHouse),
      hbs: formatMoney(hbs),
      percentage: `${Math.round((savings / inHouse) * 100)}%`,
      monthlySavings: formatMoney(savings),
      yearlySavings: formatMoney(savings * 12),
    };
  }, [hours, kind, roleId]);

  const displayedRoles = roles.map((role) =>
    role.id === 'coder'
      ? {
          ...role,
          label: kind === 'dental' ? 'Dental coder' : 'Medical coder',
          short: kind === 'dental' ? 'dental coder' : 'medical coder',
          description:
            kind === 'dental'
              ? 'CDT coding and claim review'
              : 'CPT / ICD-10 coding and audits',
        }
      : role.id === 'va'
        ? {
            ...role,
            label: kind === 'dental' ? 'Virtual dental assistant' : 'Virtual medical assistant',
            description: 'Charts, referrals, messages, admin tasks',
          }
        : role
  );

  return (
    <div className="pricing-page">
      <div className="pricing-canvas">
        <section className="pricing-hero">
          <p className="pricing-eyebrow">— PRICING · DENTAL &amp; MEDICAL</p>
          <h1>
            Remote healthcare staff. <em>60% or more</em> below in-house cost.
          </h1>
          <p>
            Pick the role you need and see your savings. Same pricing for dental and
            medical practices. No per-patient, per-claim or per-authorization fees.
          </p>
        </section>

        <section className="pricing-role-section">
          <div className="pricing-section-heading">
            <h2>1. Choose a role</h2>
            <div className="pricing-tabs" aria-label="Practice type">
              <button
                type="button"
                className={kind === 'dental' ? 'active' : ''}
                aria-pressed={kind === 'dental'}
                onClick={() => setKind('dental')}
              >
                Dental practice
              </button>
              <button
                type="button"
                className={kind === 'medical' ? 'active' : ''}
                aria-pressed={kind === 'medical'}
                onClick={() => setKind('medical')}
              >
                Medical practice
              </button>
            </div>
          </div>

          <div className="pricing-calculator">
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
                  <span className="pricing-struck">{calculation.inHouse}/mo</span>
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

              <Link href="/contact" className="pricing-primary-button">
                Hire a {calculation.role.short} →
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
            <article className="pricing-plan-card featured">
              <span className="pricing-badge">NEW PRACTICE SUPPORT</span>
              <h3>Startup practices</h3>
              <p className="pricing-plan-subtitle">For practices open less than 12 months</p>
              <p className="pricing-plan-price">
                $200
                <small>/month per billable NPI</small>
                <br />
                <strong>or 4% of collections, whichever is higher</strong>
              </p>
              <div className="pricing-enrollment">
                <p>5 free payer enrollments</p>
                <span>Medicare · Medicaid · 3 commercial payers of your choice</span>
              </div>
              <ul>
                <li>Claims, posting, AR and denials</li>
                <li>Insurance verification</li>
                <li>Monthly revenue report</li>
              </ul>
              <Link href="/contact" className="pricing-dark-button">
                Start my practice right →
              </Link>
            </article>

            <article className="pricing-plan-card">
              <span className="pricing-badge neutral">
                ESTABLISHED PRACTICES
              </span>
              <h3>Full revenue cycle management</h3>
              <p className="pricing-plan-subtitle">One simple rate. No tiers, no per-claim fees.</p>
              <p className="pricing-plan-price">
                5%
                <small> of collections</small>
                <br />
                <strong>minimum $300/month per billable NPI</strong>
              </p>
              <div className="pricing-quote-callout">
                <span>Collecting over $100,000/month?</span>
                <Link href="/contact">Get a custom quote →</Link>
              </div>
              <ul>
                <li>Everything in Startup</li>
                <li>Appeals and old AR recovery</li>
                <li>Weekly AR and denial reports</li>
              </ul>
              <Link href="/contact" className="pricing-outline-button">
                Get a quote →
              </Link>
            </article>
          </div>
        </section>

        <section className="pricing-growth-plan">
          <div>
            <span className="pricing-badge blue">ADD-ON</span>
            <h3>Practice Growth plan</h3>
            <p>
              SEO, social media management, marketing plan and website management.
              Ad spend and platform or tool costs are paid by the practice; $499 is our
              service fee.
            </p>
          </div>
          <div className="pricing-growth-price">
            <p>
              $499<small>/month</small>
            </p>
            <Link href="/contact" className="pricing-story-button">Add to my plan →</Link>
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
                playsInline
                preload="none"
                poster="/pricing/ruth-parkin-edwin.jpg"
                src="/pricing/Dr_Parkin.mp4"
                aria-label="Dr. Ruth Parkin-Edwin on HBS cost, 19 seconds"
              />
              <figcaption>
                <span className="pricing-badge testimonial">
                  50–60% LESS · 0:19
                </span>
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
                <Link href="/case-study/dr-ruth-parkin-edwin" className="pricing-story-button">
                  Watch her full story →
                </Link>
              </figcaption>
            </figure>

            <figure>
              <video
                controls
                playsInline
                preload="none"
                poster="/pricing/herma-thompson.jpg"
                src="/pricing/Dr_Herma.mp4"
                aria-label="Herma Thompson on working with HBS, 33 seconds"
              />
              <figcaption>
                <span className="pricing-badge blue">
                  2 YEARS WITH HBS · 0:33
                </span>
                <blockquote>
                  “My billing is taken care of by professionals who I’m able to reach
                  out to if I need, and who support me on a daily basis, at a rate
                  which is just phenomenal.”
                </blockquote>
                <p>
                  <strong>Herma Thompson, PMHNP-BC</strong>
                  <br />
                  <span>Psychiatric Nurse Practitioner · Thompson Mental Health</span>
                </p>
                <Link href="/case-study/thompson-mental-health" className="pricing-story-button">
                  Watch her full story →
                </Link>
              </figcaption>
            </figure>
          </div>

          <Link href="/case-study" className="pricing-story-button">
            Watch their full stories →
          </Link>
        </section>
      </div>
    </div>
  );
}
