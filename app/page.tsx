// app/page.tsx
import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical & Dental Billing Support | Hired Billing Support',
  description: 'Explore medical and dental billing, revenue cycle management, credentialing, and healthcare operations support from Hired Billing Support.',
};

export default function Home() {
  return (
    <main>
      {/* HERO */}

      <div>
        <section className="hero">
          <div className="hero-bg">
            <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width={48} height={48} patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#0A1628" strokeWidth="0.5" opacity="0.08" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <div className="hero-grain" />
          </div>
          <div className="ticker-line top">
            <span className="ticker-track" aria-hidden="true">
              RCM · AR RECOVERY · CREDENTIALING · PRIOR AUTHORIZATION · ELIGIBILITY · DENIAL MANAGEMENT · VIRTUAL ASSISTANTS · FRONT DESK · SCHEDULING · CHARGE ENTRY · PAYMENT POSTING · PATIENT COORDINATION · RCM · AR RECOVERY · CREDENTIALING · PRIOR AUTHORIZATION · ELIGIBILITY · DENIAL MANAGEMENT · VIRTUAL ASSISTANTS · FRONT DESK · SCHEDULING · CHARGE ENTRY · PAYMENT POSTING · PATIENT COORDINATION ·
            </span>
          </div>
          <div className="hero-inner">
            <div>
              <div className="eyebrow reveal reveal-1">Operational infrastructure for healthcare</div>
              <h1 className="display reveal reveal-2" style={{ fontSize: "clamp(38px, 5vw, 64px)" }}>
                Your practice should grow <em>without the</em>  <span className="underline-word">operational chaos</span>.
              </h1>
              <p className="lede reveal reveal-3">
                Hired Billing Support is the remote team behind growing practices — RCM specialists, billers, AR experts, and virtual medical assistants embedded into your workflow. So you can stop firefighting and start practicing.
              </p>
              <div className="hero-actions reveal reveal-4">
                <a href="/CostROIcalculator" className="btn btn-primary">COST & ROI CALCULATOR
                  <svg className="arrow" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </a>
                <a href="/contact" className="btn btn-text">CONTACT →</a>
              </div>
            </div>
            {/* Operational dashboard card */}
            <div className="reveal reveal-4" style={{ animationDelay: '0.5s' }}>
              <div className="hero-card">
                <div className="hero-card-header">
                  <span className="label"><span className="sample-dot" />Sample workflow — illustrative</span>
                  <span className="label" style={{ fontVariantNumeric: 'tabular-nums' }}>Illustration</span>
                </div>
                <div className="activity-feed">
                  <div className="activity-feed-title">— Illustrative workflows</div>
                  <div className="feed-row"><span>Eligibility and benefits review</span><span className="feed-tag">Example</span></div>
                  <div className="feed-row"><span>Claim follow-up</span><span className="feed-tag">Example</span></div>
                  <div className="feed-row"><span>Payment posting</span><span className="feed-tag">Example</span></div>
                  <div className="feed-row"><span>Prior authorization support</span><span className="feed-tag">Example</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="ticker-line bot">
            <span className="ticker-track" aria-hidden="true">
              RCM · CLAIM FOLLOW-UP · CREDENTIALING · MEDICAL BILLING · DENTAL SUPPORT · RCM · CLAIM FOLLOW-UP · CREDENTIALING · MEDICAL BILLING · DENTAL SUPPORT ·
            </span>
          </div>
        </section>
        <div className="trust-strip">
          <div className="container trust-inner">
            <div className="trust-label">Support for healthcare teams across</div>
            <div className="trust-logos">
              <span>Primary Care</span>
              <span>Behavioral Health</span>
              <span>Urgent Care</span>
              <span>Dental</span>
              <span>Orthopedics</span>
              <span>Cardiology</span>
            </div>
          </div>
        </div>
      </div>


      {/* PROBLEM SECTION */}
      <section className="block">
        <div className="container">
          <div className="block-head fade-in">
            <div className="eyebrow">The state of practice operations</div>
            <h2 className="display">Your doctors are charting after hours. <em>Again.</em></h2>
            <p style={{ fontSize: '18px', lineHeight: '1.6', color: 'var(--ink-mute)', marginTop: '24px', maxWidth: '640px' }}>
              Administrative demands can take time away from patient care and add pressure to already-busy practice teams.
            </p>
          </div>
          <div className="pain-ledger fade-in">
            {[
              { num: '01', title: 'Front desk is overwhelmed', desc: 'Phones don\'t stop. Verifications pile up. No-shows go uncalled. Schedules leak revenue.', stat: '' },
              { num: '02', title: 'Claims are aging', desc: 'Claims can remain unresolved without consistent follow-up. AR and cash flow need regular attention.', stat: '' },
              { num: '03', title: 'Denials need attention', desc: 'Payer requirements can change. Coding issues may go unnoticed, and appeals can be delayed.', stat: '' },
              { num: '04', title: 'Staffing takes coordination', desc: 'Wages, benefits, turnover, training, and time off all add to staffing responsibilities.', stat: '' },
              { num: '05', title: 'Doctors are doing admin', desc: 'Charting, prior authorizations, and other administrative tasks can take time away from patient care.', stat: '' },
              { num: '06', title: 'Hiring is broken', desc: 'Recruiting, training, and turnover can make it difficult to maintain consistent operational support.', stat: '' }
            ].map((pain, idx) => (
              <div key={idx} className="pain-row">
                <div className="pn">{pain.num}</div>
                <div className="ptitle">{pain.title}</div>
                <div className="pdesc">{pain.desc}</div>
                <div className="pstat">{pain.stat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="block warm" id="approach">
        <div className="container">
          <div className="block-head fade-in">
            <div className="eyebrow">A different model</div>
            <h2 className="display">Not outsourcing. <em>Operational infrastructure.</em></h2>
            <p style={{ fontSize: '18px', lineHeight: '1.6', color: 'var(--ink-mute)', marginTop: '24px', maxWidth: '640px' }}>
              We don&apos;t sell hours. We embed trained healthcare specialists directly into your workflow — operating inside your EHR, your communication tools, and your standards. You get additional back-office capacity without hiring an entire in-house team.
            </p>
          </div>
          <div className="approach-grid fade-in">
            <div className="approach-card feature">
              <span className="approach-num">— 01 / EMBEDDED TEAMS</span>
              <h3 className="display">A back office that <em>shows up</em> on Monday morning.</h3>
              <p>Pre-vetted billers, AR specialists, virtual assistants, and front desk talent — onboarded into your EHR, your SOPs, and your standards. They report to you. They feel like yours. Because operationally, they are.</p>
              <div className="approach-illust">
                <svg width="100%" height="100%" viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.9 }}>
                  <g fill="none" stroke="#00C896" strokeWidth="1">
                    <circle cx="80" cy="70" r="22" />
                    <circle cx="160" cy="70" r="22" />
                    <circle cx="240" cy="70" r="22" />
                    <circle cx="320" cy="70" r="22" />
                    <line x1="102" y1="70" x2="138" y2="70" strokeDasharray="3 3" />
                    <line x1="182" y1="70" x2="218" y2="70" strokeDasharray="3 3" />
                    <line x1="262" y1="70" x2="298" y2="70" strokeDasharray="3 3" />
                  </g>
                  <g fontFamily="var(--font-jetbrains-mono)" fontSize="9" fill="#FAF7F2" opacity="0.7" textAnchor="middle">
                    <text x="80" y="108">RCM</text>
                    <text x="160" y="108">AR</text>
                    <text x="240" y="108">VA</text>
                    <text x="320" y="108">FRONT</text>
                  </g>
                  <g fontFamily="var(--font-fraunces)" fontSize="12" fill="#FAF7F2" textAnchor="middle">
                    <text x="80" y="74">M</text>
                    <text x="160" y="74">J</text>
                    <text x="240" y="74">S</text>
                    <text x="320" y="74">A</text>
                  </g>
                </svg>
              </div>
            </div>
            <div className="approach-card">
              <span className="approach-num">— 02 / TOOLS + PEOPLE</span>
              <h3 className="display">Tools support workflows. <em>People apply judgment.</em></h3>
              <p>Workflow tools can support repeatable tasks. Specialists handle complex appeals, payer calls, and patient conversations.</p>
            </div>
            <div className="approach-card">
              <span className="approach-num">— 03 / SERVICE SCOPE</span>
              <h3 className="display">Support scoped to <em>your needs.</em></h3>
              <p>Services and engagement terms are discussed based on your workflows and the scope of support you need.</p>
            </div>
            <div className="approach-card">
              <span className="approach-num">— 04 / SCALES WITH YOU</span>
              <h3 className="display">Add capacity <em>when you need it.</em></h3>
              <p>When your practice needs additional capacity, we can discuss a support plan that fits your workflows and staffing needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="block">
        <div className="container">
          <div className="block-head fade-in">
            <div className="eyebrow">What we operate</div>
            <h2 className="display">The full operational <em>stack</em>.</h2>
            <p style={{ fontSize: 18, lineHeight: '1.6', color: 'var(--ink-mute)', marginTop: 24, maxWidth: 640 }}>
              Pick the layers you need. Run one service, or hand us the entire back office. Every engagement is shaped around your specialty, EHR, and growth stage.
            </p>
          </div>
          <div className="services-grid home-services-grid fade-in">
            <Link href="/solutions/rcm-management" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3v18h18" /><path d="M7 14l4-4 4 4 5-5" /></svg>
              <h4>Revenue Cycle Management</h4>
              <p>End-to-end ownership of your collections — coding, claim submission, AR follow-up, denials, payment posting, patient billing. One team, one accountable scorecard.</p>
              <span className="arrow-link">Explore RCM <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/ar-management" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx={12} cy={12} r={9} /><path d="M12 7v5l3 3" /></svg>
              <h4>AR Recovery &amp; Follow-Up</h4>
              <p>We work aging claims through payer calls, status checks, resubmissions, and appeals.</p>
              <span className="arrow-link">AR services <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/medical-billing-rcm" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 11l3 3 7-7" /><path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h9" /></svg>
              <h4>Medical Billing</h4>
              <p>Specialty-trained coders and billers. CPT, ICD-10, HCPCS, modifier accuracy. Clean-claim submission as a discipline, not an afterthought.</p>
              <span className="arrow-link">Billing services <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/rcm-management" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" /></svg>
              <h4>Prior Authorization</h4>
              <p>Pre-cert submission, payer follow-up, peer-to-peer prep. We shorten time-to-approval and stop the auth bottleneck from holding up patient care.</p>
              <span className="arrow-link">Prior auth <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/rcm-management" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x={3} y={4} width={18} height={16} rx={2} /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
              <h4>Insurance Verification</h4>
              <p>Real-time eligibility and benefits checks before the patient walks in. Co-pays, deductibles, coverage limits — clarified, documented, in the chart.</p>
              <span className="arrow-link">Verification <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/virtual-healthcare-solutions" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 7l-8 8-4-4" /><path d="M14 3h7v7" /><path d="M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5" /></svg>
              <h4>Virtual Medical Assistants</h4>
              <p>Charting support, message triage, refill management, referrals, lab follow-up. A clinical extension of the provider — quiet, accurate, always there.</p>
              <span className="arrow-link">Virtual MAs <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/marketing-patient-engagement" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" /></svg>
              <h4>Front Desk Support</h4>
              <p>Phones answered. Patients greeted (virtually). Schedules managed. We absorb the noise so your in-clinic team can focus on the patient in front of them.</p>
              <span className="arrow-link">Front desk <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/marketing-patient-engagement" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x={3} y={4} width={18} height={18} rx={2} /><path d="M3 10h18M8 2v4M16 2v4M8 14h2M14 14h2M8 18h2M14 18h2" /></svg>
              <h4>Scheduling &amp; Coordination</h4>
              <p>Appointment scheduling, reminders, recall, no-show recovery. We protect the calendar — the single most expensive asset in your practice.</p>
              <span className="arrow-link">Scheduling <span className="arrow">→</span></span>
            </Link>
            <Link href="/solutions/operations-management" className="service-cell">
              <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx={9} cy={7} r={4} /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>
              <h4>Healthcare Operations Mgmt</h4>
              <p>For larger practices: an operations lead embedded in your team. Workflows, dashboards, KPIs, vendor management. The COO-layer you don&apos;t have yet.</p>
              <span className="arrow-link">Operations <span className="arrow">→</span></span>
            </Link>
          </div>
        </div>
      </section>


      {/* WORKFLOW SECTION */}
      <section className="block dark" id="workflow">
        <div className="container">
          <div className="workflow fade-in">
            <div>
              <div className="eyebrow">The AI + human advantage</div>
              <h2 className="display" style={{ marginTop: '20px' }}>
                <span>AI does the lifting. </span><em><span>People do the thinking.</span></em>
              </h2>
              <p className="lede">
                <span>We pair trained healthcare specialists with AI-assisted workflows. </span>
                <span>Eligibility checks, claim review, and denial categorization can be supported with technology. </span>
                <span>Specialists focus on the work that actually requires a human — </span>
                <span>payer escalations, complex appeals, and patient relationships.</span>
              </p>
              <ul className="workflow-points">
                {[
                  {
                    num: '01',
                    title: 'Automated eligibility & scrubbing',
                    desc: 'Every claim is validated against payer rules before submission.'
                  },
                  {
                    num: '02',
                    title: 'AI-triaged denials',
                    desc: 'Denials can be categorized and routed to the appropriate specialist for review.'
                  },
                  {
                    num: '03',
                    title: 'Human-led appeals',
                    desc: 'Specialists prepare payer-specific responses for review.'
                  },
                  {
                    num: '04',
                    title: 'Real-time visibility',
                    desc: 'You see everything we see — KPIs, queues, payments, denials — in a shared dashboard.'
                  }
                ].map((point, idx) => (
                  <li key={idx}>
                    <span className="num">{point.num}</span>
                    <div className="txt">
                      <strong>{point.title}</strong>
                      <span>{point.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="workflow-diagram">
              <div className="wd-layer l1">
                <div className="wl-tag">— LAYER 01 / INTAKE</div>
                <div className="wl-name">Eligibility · Auth · Demographics</div>
              </div>
              <div className="wd-connector c1"></div>
              <div className="wd-layer l2">
                <div className="wl-tag">— LAYER 02 / AI SCRUB</div>
                <div className="wl-name">Claim validation · Payer rules</div>
              </div>
              <div className="wd-connector c2"></div>
              <div className="wd-layer l3">
                <div className="wl-tag">— LAYER 03 / SPECIALIST QUEUE</div>
                <div className="wl-name">Triaged · Routed · Tracked</div>
              </div>
              <div className="wd-connector c3"></div>
              <div className="wd-layer l4">
                <div className="wl-tag">— LAYER 04 / HUMAN JUDGMENT</div>
                <div className="wl-name">Appeals · Calls · Resolution</div>
              </div>
              <div className="wd-output">
                <div className="ot">— OUTCOME</div>
                <div className="on">Faster reimbursement. Cleaner books.</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="block warm">
        <div className="container">
          <div className="compliance fade-in">
            <div>
              <div className="eyebrow">Security and workflow discussions</div>
              <h2 className="display" style={{ marginTop: '20px' }}>Discuss your requirements <em>before an engagement.</em></h2>
              <p style={{ fontSize: '17px', lineHeight: '1.65', color: 'var(--ink-mute)', marginTop: '24px', maxWidth: '560px' }}>
                Tell us about your security, privacy, and workflow requirements so we can discuss them during project scoping.
              </p>
              <Link href="/contact" className="btn btn-ghost" style={{ marginTop: '32px' }}>Ask about security</Link>
            </div>
            <div className="compliance-badges">
              {[
                {
                  icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
                  title: 'Security requirements',
                  desc: 'Discuss safeguards and access requirements before services begin.'
                },
                {
                  icon: 'M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zM9 12l2 2 4-4',
                  title: 'Information handling',
                  desc: 'Define appropriate access and communication workflows.'
                },
                {
                  icon: 'M12 1v6m0 6v6M7 12h10M3 12a9 9 0 1118 0 9 9 0 01-18 0z',
                  title: 'Project agreements',
                  desc: 'Review applicable agreement requirements during scoping.'
                },
                {
                  icon: 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M20 8v6M23 11h-6M8.5 7a4 4 0 100-8 4 4 0 000 8z',
                  title: 'Team onboarding',
                  desc: 'Discuss training and access needs for your workflows.'
                }
              ].map((badge, idx) => (
                <div key={idx} className="badge">
                  <div className="badge-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d={badge.icon} />
                    </svg>
                  </div>
                  <div>
                    <h5>{badge.title}</h5>
                    <p>{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="block" id="faq">
        <div className="container">
          <div className="block-head fade-in" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
            <div className="eyebrow">Frequently asked</div>
            <h2 className="display">Questions <em>we hear often.</em></h2>
          </div>
          <div className="faq-list fade-in">
            {[
              {
                summary: 'How is this different from a typical VA or outsourcing company?',
                body: 'VAs sell hours. We deliver outcomes. Our team is healthcare-trained — not generalist — and embedded directly into your EHR and SOPs. For RCM, we work on a percentage-of-collections model, meaning we only get paid when you do. You\'re hiring an operational system, not a contractor.'
              },
              {
                summary: 'Which EHRs and PM systems do you work in?',
                body: 'Tell us which EHR or practice management system you use so we can discuss fit during project scoping.'
              },
              {
                summary: 'How does onboarding work?',
                body: 'Onboarding is planned around your workflows, system access, communication preferences, and support needs.'
              },
              {
                summary: 'How do you handle security requirements?',
                body: 'We can discuss project-specific privacy, security, access, and agreement requirements. Please do not share patient health information through this website.'
              },
              {
                summary: 'What does pricing look like?',
                body: 'Pricing depends on the services selected and the scope of support. Our team can discuss options during an initial conversation.'
              },
              {
                summary: 'Can we start with just one service?',
                body: 'Yes. We can discuss an individual service or a broader support arrangement based on your needs.'
              },
              {
                summary: 'Will the team really feel like ours?',
                body: 'Yes. Your team uses your email domain, joins your standups, follows your SOPs, and reports to your practice manager. To your patients, they\'re staff. To us, they\'re accountable to outcomes you define.'
              }
            ].map((item, idx) => (
              <details key={idx} className="faq" open={idx === 0}>
                <summary>
                  {item.summary}
                  <span className="toggle">+</span>
                </summary>
                <div className="faq-body">{item.body}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta" id="cta">
        <div className="final-cta-glow"></div>
        <div className="cta-inner">
          <div className="eyebrow" style={{ justifyContent: 'center', color: 'rgba(250,247,242, 0.82)' }}>Let&apos;s talk</div>
          <h2 className="display">More patient care. <em>Less administrative burden.</em></h2>
          <p>Tell us what support you are looking for and our team will follow up to discuss next steps.</p>
          <div className="actions">
            <Link href="/contact" className="btn btn-light">
              Request a call
              <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}