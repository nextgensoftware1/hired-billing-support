import StructuredData from '@/app/components/StructuredData';

export const metadata = {
  title: 'Dental Staffing Services | Hired Billing Support',
  description: 'Explore dental staffing support for assistants, coordinators, front office teams, and practice operations.',
};

export default function dental() {
  return (
 <section>
  <StructuredData
    data={{
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Dental billing and operations support',
      description: metadata.description,
      provider: { '@id': 'https://hiredbillingsupport.com/#organization' },
      url: 'https://hiredbillingsupport.com/dental',
    }}
  />
  <StructuredData
    data={{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hiredbillingsupport.com/' },
        { '@type': 'ListItem', position: 2, name: 'Dental', item: 'https://hiredbillingsupport.com/dental' },
      ],
    }}
  />
 <div>
 <section className="hero">
  <div className="hero-bg">
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width={48} height={48} patternUnits="userSpaceOnUse">
          <path
            d="M 48 0 L 0 0 0 48"
            fill="none"
            stroke="#0A1628"
            strokeWidth="0.5"
            opacity="0.08"
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>

    <div className="hero-grain" />
  </div>

  <div className="hero-inner">

    {/* LEFT SIDE */}

    <div className="reveal reveal-2">

      {/* <span className="tag">
        Style B — Pull Stat
      </span> */}

      <div className="eyebrow">
        For dental practices, DSOs &amp; cosmetic dentists
      </div>

      <h1 className="hero-title">
        Production looks strong on paper.
        <em> Collections never tell the same story.</em>
      </h1>

      <p className="hero-description">
        HBS supports dental billing and revenue cycle operations—from CDT-coded
        claims and benefit verification to PPO fee schedule review and aging-claim
        follow-up—alongside the administrative work that keeps a practice moving.
      </p>

      <div className="stat-section">

        <div className="stat-content">

          <p className="stat-description">
            HBS gives you an embedded operations team—calls, billing,
            insurance verification, RCM, and admin support.
          </p>

          <p className="stat-subtext">
            Insurance verification, claims, AR follow-up,
            write-off recovery, front desk relief—all inside your PMS,
            working like your in-house team.
          </p>

        </div>

      </div>

      <div className="cta-wrapper">
        <a href="/contact" className="cta">
          Contact Us

          <svg
            className="arrow"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>

        </a>
      </div>

    </div>

    {/* RIGHT SIDE (UNCHANGED) */}

    <div
      className="industry-hero-visual reveal reveal-4"
      style={{ animationDelay: ".55s" }}
    >

      <div className="industry-dashboard">

        <div className="dash-header">
          <div className="dash-header-label">
            — Dental Operations · Sample dashboard — illustrative data
          </div>

          <div className="dash-header-sub">Illustrative dashboard - not live practice data</div>
        </div>
        <div className="dash-queue">
          <div className="dash-queue-title">Example workflows</div>
          <div className="dash-queue-row">
            <div className="dash-q-label">Eligibility review and benefits verification</div>
            <div className="dash-q-badge badge-ok">Illustrative</div>
          </div>
          <div className="dash-queue-row">
            <div className="dash-q-label">Claim and accounts receivable follow-up</div>
            <div className="dash-q-badge badge-warn">Illustrative</div>
          </div>
          <div className="dash-queue-row">
            <div className="dash-q-label">Patient communication support</div>
            <div className="dash-q-badge badge-ok">Illustrative</div>
          </div>
        </div>

        <div className="dash-footer"><div className="dash-footer-right">Sample interface</div></div>



        </div>

      </div>

    </div>

  </section>
  {/* MONOLOGUE / PAIN */}
  <section className="block" id="pain">
    <div className="container">
      <div className="block-head fade-in">
        <div className="eyebrow">The morning every dental office knows</div>
        <h2 className="display">You already know how this <em>goes.</em></h2>
      </div>
      <div className="monologue fade-in">
        <p>It is a busy day. The schedule is full, and the team is trying to stay on time.</p>
        <p>
          Your <strong >front desk</strong> is on hold with a payer — again — trying to verify benefits for a patient who has arrived.
          A <strong >new patient </strong> call is ringing. Nobody can answer it. The hygiene patient is sitting in
          the <strong > waiting room</strong> with a clipboard nobody has time to review.
        </p>
        <p>
          Meanwhile, claims are still sitting. The <strong >PPO</strong> write-offs are confusing. The aging report
          has overdue claims that nobody has had time to review. Hygiene openings went unfilled because nobody had time to work the recall list.
        </p>
        <p>You know the practice has been working hard.</p>
        <p className="emphasis"><em>So why does the bank account not reflect it?</em></p>
      </div>
      <div className="pain-ledger fade-in">
        <div className="pain-row">
          <div className="pn">01</div>
          <div className="ptitle">Missed calls are costing you new patients.</div>
          <div className="pdesc">The phone rings during check-in, during a benefits call, during the lunch rush. Every
            missed call is a potential new patient who called the next practice on the list instead.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">02</div>
          <div className="ptitle">Insurance verification is killing your front desk.</div>
          <div className="pdesc">Benefits calls can keep staff away from patients and other front-desk responsibilities.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">03</div>
          <div className="ptitle">Production looks strong. Collections do not.</div>
          <div className="pdesc">Production and collections should be reviewed together so the practice can identify gaps in the follow-up process.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">04</div>
          <div className="ptitle">Claims are submitted but not tracked.</div>
          <div className="pdesc">Claims go out. Some come back denied. Others remain pending without timely follow-up.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">05</div>
          <div className="ptitle">Treatment plans are not getting followed up.</div>
          <div className="pdesc">Patients leave with a treatment plan and never hear back. Unscheduled treatment sits on a
            report nobody reviews. Revenue that was already accepted does not make it onto the schedule.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">06</div>
          <div className="ptitle">Outbound calls get skipped every day.</div>
          <div className="pdesc">Recall calls, appointment reminders, patient balance follow-up, no-show follow-up,
            reactivation campaigns. They are all on the list. They all get pushed to tomorrow.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">07</div>
          <div className="ptitle">PPO write-offs are quietly bleeding you.</div>
          <div className="pdesc">You are writing off contracted amounts you should be appealing. Nobody has the bandwidth to
            dig into fee schedule discrepancies, underpayments, or payer adjustments.</div>
          <div className="pstat"></div>
        </div>
        <div className="pain-row">
          <div className="pn">08</div>
          <div className="ptitle">Admin tasks pile up and patient care suffers.</div>
          <div className="pdesc">Data entry, form follow-up, documentation, appointment coordination, referral management.
            Small tasks add up until the important follow-ups fall through the cracks.</div>
          <div className="pstat">Staff burnout</div>
        </div>
      </div>
    </div>
  </section>
  {/* BEHIND THE SCENES */}
  <section className="block warm">
    <div className="container">
      <div className="block-head fade-in">
        <div className="eyebrow">What is actually happening behind the scenes</div>
        <h2 className="display">You do not have a marketing problem. <em>You have an operational problem.</em>
        </h2>
      </div>
      <div className="bts-data fade-in">
        <div className="lhs">
          <p>Dental growth does not only depend on more marketing. It depends on what happens after the patient calls.</p>
          <p>Your practice is producing more than your back office can clean up. <strong>The more you grow, the wider the gap gets.</strong></p>
          <p>Calls come in while patients are being checked in. Insurance verification is delayed. Treatment plans are
            not followed up consistently. Claims are submitted but not tracked. AR is reviewed too late. Outbound calls
            get skipped. Admin tasks pile up.</p>
          <p>Small daily gaps can make it harder to keep administrative and billing work on track.</p>
        </div>

      </div>
      <div className="pull-quote fade-in"  style={{background: 'rgba(0,200,150,.06)', borderLeftColor: 'var(--signal)', }}>
        That is not a staffing problem you fix by posting on Indeed. That is an operational layer your practice is
        missing — and HBS is built to be that layer.
      </div>
    </div>
  </section>
  {/* SOLUTION */}
  <section className="block" id="solution">
    <div className="container">
      <div className="solution-card fade-in">
        <div className="solution-glow" />
        <div className="eyebrow" style={{color: 'var(--signal)'}}>— Our model</div>
        <h2 className="display" style={{marginTop: 20}}>We do not replace your team. <em>We are the operational layer your team has been waiting for.</em></h2>
        <p>Hired Billing Support offers dental billing and operations support for claims, accounts receivable, recall, and administrative workflows.
          Support can be scoped to fit the practice management systems and processes your practice already uses.</p>
        <p>Team members learn the agreed workflows, service requirements, and communication preferences for your practice.</p>
        <p>We discuss how support can fit alongside your existing process.</p>
      </div>
    </div>
  </section>



{/* ═══ 5. CORE DENTAL SUPPORT SERVICES ═══ */}
<section className="industry-section warm" id="services">
  <div className="container">
    <div className="section-header fade-in">
      <div className="eyebrow">What we run for your practice</div>
      <h2 className="section-title">The full dental operations <em>stack.</em></h2>
      <p className="section-subtitle">Pick the layers you need. Run one service, or hand us the entire back office. Every service runs inside your existing software and workflow.</p>
    </div>
    <div className="service-grid fade-in">
      <div className="service-card">
        <div className="service-card-tag tag-calls">Inbound</div>
        <h4>Inbound Call Support</h4>
        <div className="pain">Pain: Missed calls, long holds, overwhelmed front desk</div>
        <p>New patient inquiries and scheduling, insurance, billing and treatment questions are answered, documented and routed for you. Your in-office team stays focused, and no call is missed during check-in or the lunch rush.</p>
        <div className="outcome">→ More calls answered. More patients scheduled.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-calls">Outbound</div>
        <h4>Outbound Call Support</h4>
        <div className="pain">Pain: Recall gaps, no-shows and unscheduled treatment</div>
        <p>We handle appointment reminders, recall calls, hygiene reactivation, treatment plan and no-show follow-up, balance calls and new patient callbacks. Steady, consistent outreach turns missed opportunities into scheduled care.</p>
        <div className="outcome">→ Fuller schedules, fewer gaps, better recall.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-rcm">RCM</div>
        <h4>Dental Billing &amp; Revenue Cycle Management</h4>
        <div className="pain">Pain: Claims sitting, AR growing, collections lagging</div>
        <p>HBS supports CDT coding and dental claim submission, claim-status follow-up, and payment posting. PPO contract and fee schedule review can identify write-off discrepancies and potential underpayments; denials are categorized and appealed when appropriate. Crown, bridge, and implant claims follow the same plan-specific coverage and documentation checks.</p>
        <div className="outcome">→ Steady cash flow. Collections match production.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-insurance">Insurance</div>
        <h4>Insurance Verification</h4>
        <div className="pain">Pain: Unverified patients, cost surprises, claim delays</div>
        <p>Eligibility checks and benefit breakdowns cover deductibles, co-insurance, annual maximums, frequency limits, waiting periods, missing-tooth clauses, and PPO fee schedule details. We flag dental pre-authorization requirements and document treatment-specific coverage—including for crown, bridge, and implant procedures—before the visit.</p>
        <div className="outcome">→ Cleaner treatment plans. Fewer surprised patients.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-ar">AR &amp; Claims</div>
        <h4>Dental AR &amp; Denial Management</h4>
        <div className="pain">Pain: Aging AR, untouched 90+ buckets, slow recovery</div>
        <p>Dental accounts receivable is tracked across 30, 60, 90, and 120+ days. HBS follows up with payers, resubmits claims, categorizes denials, and prepares narrative appeals where appropriate, then tracks payment resolution.</p>
        <div className="outcome">→ Faster payments, smaller buckets, more revenue.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-patient">Patient Comm</div>
        <h4>Treatment Plan Follow-Up</h4>
        <div className="pain">Pain: Accepted treatment never booked, revenue lost</div>
        <p>Patients who said yes to treatment but never booked get consistent, professional follow-up. We review unscheduled treatment reports daily, and warm outreach turns accepted treatment into completed care and collected revenue.</p>
        <div className="outcome">→ Accepted treatment that actually gets completed.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-admin">Admin</div>
        <h4>Administrative Support</h4>
        <div className="pain">Pain: Tasks piling up, missed follow-ups, late data entry</div>
        <p>Patient data entry, appointment coordination, form follow-up, insurance document collection, daily task queues, provider schedules, referral management and reporting. We are the remote admin layer that keeps your operations moving.</p>
        <div className="outcome">→ Less admin burden, more focus on patient care.</div>
      </div>
      <div className="service-card">
        <div className="service-card-tag tag-patient">Communication</div>
        <h4>Patient Communication Support</h4>
        <div className="pain">Pain: Unanswered questions, unclear statements, frustration</div>
        <p>Billing questions answered with clarity and empathy, statements sent on schedule, and balance follow-up that never feels pushy. We also explain insurance and handle post-treatment communication that builds loyalty, not friction.</p>
        <div className="outcome">→ A better patient experience. Stronger retention.</div>
      </div>
    </div>
  </div>
</section>






{/* ═══ 6. INBOUND + OUTBOUND CALL WORKFLOW ═══ */}
<section className="industry-section">
  <div className="container">
    <div className="section-header fade-in">
      <div className="eyebrow">Patient communication workflow</div>
      <h2 className="section-title">Every patient call answered. Every follow-up <em>tracked.</em></h2>
      <p className="section-subtitle">HBS supports the full patient communication cycle — from the moment a phone rings to the follow-up that closes the loop. Your front desk handles patients in the chair. We handle the phones and the outreach.</p>
    </div>
    <div className="workflow-dashboard fade-in">
      <div className="wf-node"><div className="wf-dot wf-dot--signal">01</div><div className="wf-node-label">Call Received</div><div className="wf-node-sub">Inbound answered</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">02</div><div className="wf-node-label">Need Identified</div><div className="wf-node-sub">Schedule · insurance · billing</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">03</div><div className="wf-node-label">Documented</div><div className="wf-node-sub">Notes in PMS</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--amber">04</div><div className="wf-node-label">Task Routed</div><div className="wf-node-sub">Or completed live</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">05</div><div className="wf-node-label">Follow-Up Set</div><div className="wf-node-sub">Tracked · scheduled</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">06</div><div className="wf-node-label">Outbound Call</div><div className="wf-node-sub">Recall · reminder · TX</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--ink">07</div><div className="wf-node-label">Loop Closed</div><div className="wf-node-sub">Patient scheduled</div></div>
    </div>
    {/* <div className="pull-quote fade-in">Your front desk does not need to choose between the patient standing in front of them and the patient calling on the phone. HBS makes sure both are taken care of.</div> */}
      {/* TESTIMONIALS SECTION */}
      {/* Testimonials are hidden until written permission is confirmed. */}
  </div>
</section>















<section className="industry-section industry-section--warm">
  <div className="container">
    <div className="section-header fade-in">
      <div className="eyebrow">Insurance verification process</div>
      <h2 className="section-title">Benefits verified before the patient <em>sits down.</em></h2>
      <p className="section-subtitle">Insurance confusion delays treatment, frustrates patients, and creates claim errors. HBS supports coverage verification — so your team presents treatment with confidence, not guesswork.</p>
    </div>
    <div className="process-timeline fade-in">
      <div className="process-step">
        <div className="process-step-num">01</div>
        <div><h4>Collect patient and insurance details</h4><p>Patient demographics, insurance ID, group number, subscriber information, and secondary coverage details pulled from the schedule and patient record.</p></div>
      </div>
      <div className="process-step">
        <div className="process-step-num">02</div>
        <div><h4>Check eligibility and active coverage</h4><p>Eligibility confirmed with the payer — plan active, patient covered, effective dates validated, network status confirmed for the rendering provider.</p></div>
      </div>
      <div className="process-step">
        <div className="process-step-num">03</div>
        <div><h4>Break down benefits and limitations</h4><p>Deductibles, co-pays, co-insurance, annual maximums, remaining benefits, frequency limitations, waiting periods, age limitations, and downgrades — all documented clearly.</p></div>
      </div>
      <div className="process-step">
        <div className="process-step-num">04</div>
        <div><h4>Review treatment-specific coverage</h4><p>Coverage confirmed for the specific procedures scheduled — including missing tooth clauses, PPO fee schedule confirmation, and pre-authorization requirements flagged if applicable.</p></div>
      </div>
      <div className="process-step">
        <div className="process-step-num">05</div>
        <div><h4>Document verification notes in your system</h4><p>All verification details entered directly into the patient chart inside your practice management software. Front desk sees everything before the patient arrives. No separate reports to check.</p></div>
      </div>
      <div className="process-step">
        <div className="process-step-num">06</div>
        <div><h4>Flag unclear coverage for review</h4><p>If coverage is unclear, limitations are unusual, or plan details do not match expected benefits, the issue is flagged for the office before the appointment — not discovered at the chair.</p></div>
      </div>
    </div>
  </div>
</section>


{/* ═══ 8. DENTAL RCM WORKFLOW ═══ */}
<section className="industry-section industry-section--ink">
  <div className="container">
    <div className="section-header fade-in">
      <div className="eyebrow eyebrow--light">Dental revenue cycle workflow</div>
      <h2 className="section-title">From claim readiness to collected <em>revenue.</em></h2>
      <p className="section-subtitle">Production does not automatically become collections. Claims need to be clean, submitted fast, tracked actively, and followed up aggressively. HBS manages every step of the dental revenue cycle.</p>
    </div>
    <div className="workflow-dashboard fade-in">
      <div className="wf-node"><div className="wf-dot wf-dot--signal">01</div><div className="wf-node-label">Claim Ready</div><div className="wf-node-sub">Verified · coded</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">02</div><div className="wf-node-label">Submission</div><div className="wf-node-sub">Same-day · clean</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">03</div><div className="wf-node-label">Tracking</div><div className="wf-node-sub">Status monitored</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--amber">04</div><div className="wf-node-label">Follow-Up</div><div className="wf-node-sub">Payer · resubmit</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">05</div><div className="wf-node-label">Payment Posted</div><div className="wf-node-sub">Reconciled daily</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--amber">06</div><div className="wf-node-label">Denial/Appeal</div><div className="wf-node-sub">Categorized · worked</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--signal">07</div><div className="wf-node-label">AR Review</div><div className="wf-node-sub">30 · 60 · 90 · 120+</div></div>
      <div className="wf-node"><div className="wf-dot wf-dot--ink">08</div><div className="wf-node-label">Collected</div><div className="wf-node-sub">Revenue secured</div></div>
    </div>
    <div className="pull-quote fade-in" style={{background: 'rgba(0,200,150,.06)', borderLeftColor: 'var(--signal)', color: 'var(--paper)'}}>PPO adjustments, underpayments, downgrades, and frequency denials are not just accepted. They are reviewed, appealed when appropriate, and tracked to close the gap between production and collection.</div>
  </div>
</section>




 <div>
  {/* ═══ 9. HOW HBS WORKS WITH YOUR DENTAL TEAM ═══ */}
  <section className="industry-section">
    <div className="container">
      <div className="section-header fade-in">
        <div className="eyebrow">How we work</div>
        <h2 className="section-title">We do not sit outside your practice. <em>We sit inside it.</em></h2>
        <p className="section-subtitle">HBS works inside your existing dental software, follows your SOPs, and communicates through your channels. You do not need to change how you run. We adapt to you.</p>
      </div>
      <div className="how-grid fade-in">
        <div className="how-card">
          <span className="num">— 01</span>
          <h4>We log into your software.</h4>
          <p>Open Dental. Dentrix. Eaglesoft. Curve. Denticon. CareStack. We work where you work. No exports, no portals, no &quot;email us the file.&quot;</p>
        </div>
        <div className="how-card">
          <span className="num">— 02</span>
          <h4>We follow your workflow.</h4>
          <p>We learn your SOPs, fee schedules, appointment types, provider notes, write-off rules, payer mix, and office processes. We plug into how you already run.</p>
        </div>
        <div className="how-card">
          <span className="num">— 03</span>
          <h4>We report to your team.</h4>
          <p>Daily Slack, Teams, or email updates. Weekly KPI review. Monthly working sessions. We function as a department inside your practice, not a vendor on the outside.</p>
        </div>
        <div className="how-card">
          <span className="num">— 04</span>
          <h4>We use your communication tools.</h4>
          <p>Our team is on your channels. They answer patient calls from your number. They email from your domain. To everyone outside — they are your practice.</p>
        </div>
      </div>
    </div>
  </section>
  {/* ═══ 10. AI + HUMAN ADVANTAGE ═══ */}
  <section className="industry-section industry-section--warm">
    <div className="container">
      <div className="section-header fade-in">
        <div className="eyebrow">The AI + human advantage</div>
        <h2 className="section-title">AI supports the repetitive work. <em>Humans handle the conversations and decisions.</em></h2>
        <p className="section-subtitle">You do not want a chatbot calling a payer or AI explaining a balance to a confused patient. AI can support tracking while people handle the judgment.</p>
      </div>
      <div className="ai-split fade-in">
        <div className="ai-col ai-col--machine">
          <div className="ai-col-label">AI-assisted workflows</div>
          <div className="ai-items">
            <div className="ai-item"><div className="ai-item-dot" /><p>Technology-assisted eligibility review</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Claim scrubbing against payer rules before submission</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Call queue monitoring and routing with priority detection</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Denial categorization and pattern tracking by payer and reason</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Follow-up reminders, task queue management, and deadline tracking</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Reporting dashboards — production, collection, AR aging, call volume</p></div>
          </div>
        </div>
        <div className="ai-col ai-col--human">
          <div className="ai-col-label">Human dental specialists</div>
          <div className="ai-items">
            <div className="ai-item"><div className="ai-item-dot" /><p>Patient phone conversations — scheduling, questions, billing support</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Insurance verification calls that require live payer interaction</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Treatment plan follow-up with empathy and clinical context</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>Claim appeal narratives and payer escalation calls</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>PPO write-off review and underpayment appeal decisions</p></div>
            <div className="ai-item"><div className="ai-item-dot" /><p>AR judgment calls — which claims to push, which to write off, when to escalate</p></div>
          </div>
        </div>
      </div>
      <div className="pull-quote fade-in" style={{background: 'rgba(0,200,150,.06)', borderLeftColor: 'var(--signal)', }} >Technology can support routine tracking while people handle payer conversations and patient questions.</div>
    </div>
  </section>
</div>













<div>
  {/* ═══ 12. WHY NOT HIRE MORE STAFF ═══ */}
  <section className="industry-section industry-section--warm">
    <div className="container">
      <div className="section-header fade-in">
        <div className="eyebrow">The honest comparison</div>
        <h2 className="section-title">Why not just hire another <em>front desk person?</em></h2>
        <p className="section-subtitle">You already tried. That is why you are reading this. More staff does not automatically fix broken workflows. Let us do the comparison honestly.</p>
      </div>
      <div className="compare-wrap fade-in">
        <div className="compare-header"><span /><span className="hbs-col">Embedded HBS team</span><span>Hire in-house</span></div>
        <div className="compare-row"><span className="c-label">Cost structure</span><span className="c-hbs">Flexible — scales with need</span><span className="c-other">Salary, benefits, and related hiring costs</span></div>
        <div className="compare-row"><span className="c-label">Ramp time</span><span className="c-hbs">Onboarding based on your workflow</span><span className="c-other">Depends on hiring and training</span></div>
        <div className="compare-row"><span className="c-label">Sick days / PTO</span><span className="c-hbs">Cross-covered every day</span><span className="c-other">Work stops when they are out</span></div>
        <div className="compare-row"><span className="c-label">Skills covered</span><span className="c-hbs">Calls, billing, insurance, AR, admin, recalls</span><span className="c-other">One person, one or two skills</span></div>
        <div className="compare-row"><span className="c-label">Process continuity</span><span className="c-hbs">Documented workflows</span><span className="c-other">Knowledge may depend on individuals</span></div>
        <div className="compare-row"><span className="c-label">Management load</span><span className="c-hbs">We manage the team. They report to you.</span><span className="c-other">You manage, train, review, replace</span></div>
        <div className="compare-row"><span className="c-label">Call volume handling</span><span className="c-hbs">Scales with demand — marketing, seasons</span><span className="c-other">One person handles what they can</span></div>
      </div>
      <div className="pull-quote fade-in"  style={{background: 'rgba(0,200,150,.06)', borderLeftColor: 'var(--signal)', }}>When your one in-house person leaves, all the institutional knowledge leaves with them. With an embedded team, the SOPs are documented, the system runs, and the work continues regardless.</div>
    </div>
  </section>
  {/* ═══ 13. WHO THIS IS FOR ═══ */}
  <section className="industry-section">
    <div className="container">
      <div className="section-header fade-in">
        <div className="eyebrow">Who this is for</div>
        <h2 className="section-title">We support dental practices of every size <em>and specialty.</em></h2>
        <p className="section-subtitle">Whether you are a solo practice managing everything yourself or a DSO standardizing operations across locations, HBS adapts to how you work.</p>
      </div>
      <div className="audience-grid fade-in">
        <div className="audience-card">
          <h4>Solo Dental Practices</h4>
          <p>One doctor, small team, wearing every hat</p>
        </div>
        <div className="audience-card">
          <h4>General Dentistry</h4>
          <p>Multi-provider practices with growing volume</p>
        </div>
        <div className="audience-card">
          <h4>Cosmetic Dentistry</h4>
          <p>High-value cases, complex treatment plans</p>
        </div>
        <div className="audience-card">
          <h4>Dental Service Organizations</h4>
          <p>Multi-location groups needing standardization</p>
        </div>
        <div className="audience-card">
          <h4>Orthodontic Practices</h4>
          <p>Long treatment cycles, insurance phase tracking</p>
        </div>
        <div className="audience-card">
          <h4>Pediatric Dental Practices</h4>
          <p>High patient volume, parent communication</p>
        </div>
        <div className="audience-card">
          <h4>Oral Surgery</h4>
          <p>Pre-authorization, medical cross-coding</p>
        </div>
        <div className="audience-card">
          <h4>Dental Implant Practices</h4>
          <p>Procedure-specific coverage and claim follow-up</p>
        </div>
        <div className="audience-card">
          <h4>Periodontics &amp; Specialty</h4>
          <p>Frequency limitations, complex payer rules</p>
        </div>
        <div className="audience-card">
          <h4>Multi-location Dental Practices</h4>
          <p>Centralized billing, distributed operations</p>
        </div>
      </div>
    </div>
  </section>
</div>


<section className="block" id="faq">
  <div className="container">
    <div
      className="block-head fade-in"
      style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}
    >
      <div className="eyebrow">Frequently asked questions</div>
      <h2 className="display">
        Common questions from dental practices <em>considering HBS.</em>
      </h2>
    </div>

    <div className="faq-list fade-in">
      {[
        {
          summary: "How does HBS handle inbound calls for my dental practice?",
          body:
            "HBS agents answer calls on behalf of your practice using your phone systems and scripts. Calls are documented inside your practice management software. Scheduling requests, insurance questions, billing inquiries, and treatment questions are handled live or routed to the appropriate team member — so patients never hear 'we'll call you back' unless it is genuinely needed.",
        },
        {
          summary: "What dental software does HBS work with?",
          body:
            "We work inside Open Dental, Dentrix, Eaglesoft, Curve, Denticon, CareStack, and most cloud-based and server-based dental practice management systems. We use your existing software — we do not ask you to switch or export data into a separate portal.",
        },
        {
          summary: "How does dental insurance verification work with HBS?",
          body:
            "We support insurance verification before scheduled appointments. Benefits, deductibles, maximums, frequency limitations, waiting periods, and coverage details are documented inside the patient chart. If there is unclear coverage or a plan issue, we flag it before the patient arrives — not at the chair.",
        },
        {
          summary:
            "Can HBS handle outbound calls like recall and treatment follow-up?",
          body:
            "Yes. We manage recall campaigns, hygiene reactivation, treatment plan follow-up, appointment reminders, no-show callbacks, patient balance follow-up, and new patient inquiry callbacks. All outbound activity is documented inside your system so your team has full visibility.",
        },
        {
          summary: "How does HBS manage dental AR and claim follow-up?",
          body:
            "We work every aging bucket — 30, 60, 90, and 120+ days. Claims are tracked from submission through resolution. Payer follow-up calls are made on pending claims. Denials are categorized and appealed. Payment posting is reconciled. Outcomes depend on each practice and payer.",
        },
        {
          summary:
            "Does HBS provide remote administrative support for dental offices?",
          body:
            "Yes. We support patient data entry, appointment coordination, form follow-up, documentation management, insurance document collection, referral tracking, daily task queues, and reporting. We become the remote admin layer that handles the operational work your in-office team cannot get to.",
        },
        {
          summary:
            "How does onboarding work for my dental practice?",
          body:
            "Onboarding is planned around your workflows, system access, communication preferences, and support needs.",
        },
        {
          summary: "How should I share patient health information?",
          body:
            "Please do not send patient health information through this website. Project-specific privacy, security, and agreement requirements can be discussed with our team before services begin.",
        },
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
    <div className="final-cta-glow" />
    <div className="cta-inner">
      <div className="eyebrow" style={{justifyContent: 'center', color: 'rgba(250,247,242, 0.82)'}}>Build your dental support team
      </div>
      <h2 className="display">Discuss your dental operations support needs.</h2>
      <p>Tell us about the support your practice is looking for and our team can discuss possible next steps.</p>
      <div className="actions">
        <a href="/contact" className="btn btn-light">        Request a call
          <svg className="arrow" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      <div className="trust-line">Dental billing and operations support</div>
    </div>
  </section>
</div>

</section>

  );
}
