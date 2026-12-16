import type { Centrepiece, GenericCentre } from "@/lib/types";

/** Solo & family: what the office manager keeps vs what HBS takes */
function SoloHats() {
  const rows = [
    { job: "Front desk", keep: "Greeting patients, check-in and check-out.", take: "Overflow and lunch calls, confirmations, recall lists." },
    { job: "Insurance", keep: "Answering a patient's coverage question at the desk.", take: "Verifying every patient 2–3 days ahead, with notes in the chart." },
    { job: "Claims", keep: "Making sure clinical notes are complete.", take: "Code review, X-rays and narratives, sending and posting." },
    { job: "Unpaid claims", keep: "Deciding what to write off.", take: "Calling payers, corrected claims and appeals." },
    { job: "Reports", keep: "Running the practice.", take: "A one-page monthly report and a short call." },
  ];
  return (
    <div className="hats">
      <div className="hats__head" aria-hidden="true">
        <span>The job</span><span>Your team keeps</span><span>We take</span>
      </div>
      {rows.map((r) => (
        <div key={r.job} className="card hat">
          <h3>{r.job}</h3>
          <p className="hat__keep">{r.keep}</p>
          <p className="hat__take">{r.take}</p>
        </div>
      ))}
    </div>
  );
}

/** Orthodontics: how a case gets paid over time */
function OrthoTimeline() {
  const stages = [
    { when: "Consultation", what: "Benefits check", text: "Lifetime ortho maximum, amount already used, age limit and how the plan pays.", check: "Was the maximum used at another office?" },
    { when: "Banding", what: "First claim", text: "Claim sent with D8080 or D8090 and the records the payer asks for.", check: "Did the initial payment arrive?" },
    { when: "Months 1–24", what: "Installments", text: "Periodic claims or automatic payments, on each payer's schedule.", check: "Are payments still arriving each month or quarter?" },
    { when: "Plan changes", what: "New coverage", text: "A parent changes jobs. The new plan is verified and billed for the remaining months.", check: "Was the new plan billed at all?" },
    { when: "Debond", what: "Final claims", text: "Retention billed (D8680) and the patient contract reconciled with insurance.", check: "Is the full case fee collected?" },
  ];
  return (
    <>
      <ol className="timeline">
        {stages.map((s) => (
          <li key={s.when}>
            <p className="timeline__when">{s.when}</p>
            <p className="timeline__what">{s.what}</p>
            <p className="body">{s.text}</p>
            <p className="timeline__check">We check: {s.check}</p>
          </li>
        ))}
      </ol>
      <p className="note">Codes shown are common examples. Each payer sets its own payment schedule and requirements.</p>
    </>
  );
}

/** Oral surgery & perio: which plan usually gets the claim */
function SurgeryWhichPlan() {
  const tag = { dental: "Usually dental", medical: "Often medical", either: "Depends on the case" } as const;
  const rows: { name: string; plan: keyof typeof tag; text: string }[] = [
    { name: "Impacted wisdom teeth", plan: "either", text: "Usually the dental plan. Some medical plans cover certain diagnoses or hospital cases, so we check both." },
    { name: "Biopsy and pathology", plan: "medical", text: "Often billed to the medical plan with CPT and ICD-10 codes." },
    { name: "Facial trauma and accidents", plan: "medical", text: "Medical first in many cases. Accident details and other coverage are checked." },
    { name: "Oral appliance for sleep apnea", plan: "medical", text: "Billed to medical with a sleep study and physician order (HCPCS E0486)." },
    { name: "IV sedation", plan: "either", text: "Billed in the time units each payer uses. Medical necessity can change who pays." },
    { name: "Bone grafts and implants", plan: "dental", text: "Usually dental, with the missing-tooth clause and annual maximum checked first." },
    { name: "Osseous surgery and SRP", plan: "dental", text: "Dental, with recent perio charts, pocket depths and narratives attached." },
  ];
  return (
    <div className="plans">
      {rows.map((r) => (
        <div key={r.name} className="card plan">
          <span className={`plan__tag plan__tag--${r.plan}`}>{tag[r.plan]}</span>
          <h3>{r.name}</h3>
          <p className="body">{r.text}</p>
        </div>
      ))}
    </div>
  );
}

/** DSO: sample monthly location scorecard */
function DsoScorecard() {
  const rows = [
    { loc: "Location A", ar: 22, over90: "4%", denial: "3%", verified: "99%", flags: [] as string[] },
    { loc: "Location B", ar: 31, over90: "9%", denial: "6%", verified: "97%", flags: ["denial"] },
    { loc: "Location C", ar: 41, over90: "15%", denial: "8%", verified: "92%", flags: ["ar", "over90", "denial"] },
    { loc: "Location D (new)", ar: 48, over90: "21%", denial: "11%", verified: "85%", flags: ["ar", "over90", "denial", "verified"] },
  ];
  const cls = (r: (typeof rows)[number], k: string) => `num${r.flags.includes(k) ? " flag" : ""}`;
  return (
    <div className="card scorecard">
      <table>
        <caption>Sample with made-up figures. Figures in red need attention.</caption>
        <thead>
          <tr>
            <th scope="col">Location</th>
            <th scope="col">Days in AR</th>
            <th scope="col">Claims over 90 days</th>
            <th scope="col">Denial rate</th>
            <th scope="col">Verified before visit</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.loc}>
              <th scope="row">{r.loc}</th>
              <td className={cls(r, "ar")}>{r.ar}</td>
              <td className={cls(r, "over90")}>{r.over90}</td>
              <td className={cls(r, "denial")}>{r.denial}</td>
              <td className={cls(r, "verified")}>{r.verified}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Pediatric: general vs pediatric practice */
function PediatricCompare() {
  const rows = [
    { topic: "Who's insured", general: "One adult patient, one plan.", pediatric: "A child on one or two parents' plans, or Medicaid / CHIP." },
    { topic: "Frequencies", general: "Mostly the same for every adult.", pediatric: "Fluoride, sealants and X-rays change with age." },
    { topic: "Eligibility", general: "Rarely changes mid-year.", pediatric: "Medicaid eligibility can change month to month." },
    { topic: "Who you call", general: "The patient.", pediatric: "A parent or guardian, sometimes two." },
  ];
  return (
    <div className="card compare">
      <div className="compare__row compare__row--head" aria-hidden="true">
        <span />
        <span>General practice</span>
        <span style={{ color: "var(--signal-text)" }}>Pediatric practice</span>
      </div>
      {rows.map((r) => (
        <div key={r.topic} className="compare__row">
          <strong>{r.topic}</strong>
          <span style={{ color: "var(--ink-mute)" }}>{r.general}</span>
          <span style={{ fontWeight: 500 }}>{r.pediatric}</span>
        </div>
      ))}
    </div>
  );
}


/* ======================= Service pages ======================= */

/** Insurance verification: the note left in the chart */
function IvNote() {
  const rows: [string, string, boolean?][] = [
    ["Coverage", "Active · PPO · effective 01/01/2026"],
    ["Annual maximum", "$1,500 · used $420 · remaining $1,080"],
    ["Deductible", "$50 · met"],
    ["Benefits", "Preventive 100% · Basic 80% · Major 50%"],
    ["Prophy", "2 per year · last 06/14 · OK"],
    ["Bitewings", "1 per 12 months · last 06/14 · due", true],
    ["FMX / pano", "1 per 5 years · last 2022 · not covered yet"],
    ["Missing tooth clause", "YES · #19 extracted 2023 · bridge/implant not covered", true],
    ["Posterior composites", "Downgraded to amalgam rate", true],
    ["Crowns", "Replacement every 5 years · #30 done 2021"],
  ];
  return (
    <div className="ivnote">
      <div className="card ivnote__card">
        <p className="ivnote__title">Insurance note · verified 3 days before the visit</p>
        <dl style={{ margin: 0 }}>
          {rows.map(([k, v, flag]) => (
            <div key={k} className={`ivnote__row${flag ? " ivnote__row--flag" : ""}`}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="note" style={{ fontFamily: "var(--sans)" }}>Sample note with made-up details.</p>
      </div>
      <div className="ivnote__side">
        <p>The three lines in red are the ones that cause trouble at checkout. A portal usually shows that the plan is active, and little else.</p>
        <p className="body">We find the rest (frequency history, clauses, downgrades) by phone when we have to, and write it where your team will see it.</p>
      </div>
    </div>
  );
}

/** Billing: what each claim needs before it goes out */
function BillingAttachments() {
  const procs = [
    { name: "Crown", code: "D2740 and related codes", needs: ["Pre-op X-ray", "Narrative if it replaces an old crown", "Date of the previous crown"] },
    { name: "Scaling & root planing", code: "D4341 / D4342", needs: ["Recent full perio chart", "Pocket depths of 4 mm or more", "X-rays showing bone loss"] },
    { name: "Core build-up", code: "D2950", needs: ["X-ray", "Narrative on remaining tooth structure"] },
    { name: "Surgical extraction", code: "D7210", needs: ["X-ray", "Narrative on why it was surgical"] },
    { name: "Implant", code: "D6010", needs: ["Date the tooth was lost", "X-ray", "Missing-tooth clause checked"] },
    { name: "Perio maintenance", code: "D4910", needs: ["Date of the last SRP", "Frequency check"] },
  ];
  return (
    <>
      <ul className="procs grid" style={{ ["--min" as string]: "320px" }}>
        {procs.map((p) => (
          <li key={p.name} className="card proc">
            <h3>{p.name}</h3>
            <p className="proc__code">{p.code}</p>
            <ul>{p.needs.map((n) => <li key={n}>{n}</li>)}</ul>
          </li>
        ))}
      </ul>
      <p className="note">Common payer requirements. Each payer has its own rules, and we follow theirs.</p>
    </>
  );
}

/** AR: the four aging columns */
function ArBuckets() {
  const buckets = [
    { days: "0–30 days", color: "#DDF5EC", what: "Most claims are just processing.", fix: "We check for rejections and missing information so nothing stalls." },
    { days: "31–60 days", color: "#F2EDE3", what: "Something is usually missing.", fix: "We call the payer, find out what they need, and send it." },
    { days: "61–90 days", color: "#EAD6BC", what: "The claim is stuck or denied.", fix: "We correct and resubmit, or start an appeal." },
    { days: "90+ days", color: "#F3CACA", what: "Timely filing is getting close.", fix: "These go first. We appeal what can be won and close what can't, with a reason." },
  ];
  return (
    <ol className="buckets grid" style={{ ["--min" as string]: "250px", gap: 16 }}>
      {buckets.map((b) => (
        <li key={b.days} className="card bucket">
          <p className="bucket__head" style={{ background: b.color }}>{b.days}</p>
          <div className="bucket__body">
            <strong>{b.what}</strong>
            <p className="body">{b.fix}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** PPO: one crown, five numbers */
function PpoExample() {
  const nums = [
    { label: "Your fee", value: "$1,250" },
    { label: "PPO contracted fee", value: "$865" },
    { label: "Plan pays 50%, so expect", value: "$432.50" },
    { label: "Actually paid", value: "$389.00", flag: true },
    { label: "Underpaid", value: "$43.50", sub: "on one crown", flag: true },
  ];
  return (
    <>
      <dl className="ppo" style={{ margin: 0 }}>
        {nums.map((n) => (
          <div key={n.label} className={`card ppo__num${n.flag ? " ppo__num--flag" : ""}`}>
            <dt>{n.label}</dt>
            <dd>{n.value}{n.sub && <small>{n.sub}</small>}</dd>
          </div>
        ))}
      </dl>
      <p className="ppo__text">In most offices, the $385 difference between your fee and the contract is written off automatically, and the $43.50 underpayment goes with it. Nobody sees it, because the write-off looks normal.</p>
      <p className="note">Example with made-up figures.</p>
    </>
  );
}

/** Front desk: a Tuesday call log */
function FrontdeskLog() {
  const log = [
    { t: "8:05 am", k: "Overflow", x: "New patient, toothache. Booked for 10:30 today, insurance details taken." },
    { t: "9:40 am", k: "Confirmations", x: "22 patients confirmed for Wednesday. Two cancellations, both slots refilled from the recall list." },
    { t: "12:15 pm", k: "Lunch cover", x: "Five calls answered while the office was at lunch. Three appointments booked." },
    { t: "2:30 pm", k: "Recall", x: "Patients overdue for hygiene called. Seven booked; the rest sent a text with a booking link." },
    { t: "4:10 pm", k: "No-show", x: "This morning's no-show called and rebooked for next week." },
    { t: "5:20 pm", k: "Summary", x: "End-of-day note sent to the office manager." },
  ];
  return (
    <>
      <ol className="calllog">
        {log.map((l) => (
          <li key={l.t}>
            <span className="calllog__time">{l.t}</span>
            <span className="calllog__kind">{l.k}</span>
            <span className="calllog__text">{l.x}</span>
          </li>
        ))}
      </ol>
      <p className="note">An example day. Your scripts, your scheduling rules.</p>
    </>
  );
}

/** Treatment plans: the follow-up rhythm */
function TreatmentRhythm() {
  const steps = [
    { when: "Day 1", what: "Text", text: "A thank-you with the treatment estimate and the office number." },
    { when: "Day 3", what: "Call", text: "Answer questions about cost and coverage. Offer times." },
    { when: "Day 10", what: "Call", text: "Share payment and financing options. Offer times again." },
    { when: "Day 30", what: "Last call", text: "If they're not ready, we note why so your team knows." },
    { when: "Oct – Dec", what: "Reminder", text: "Patients with unused benefits hear from us before their maximum resets." },
  ];
  return (
    <>
      <ol className="timeline">
        {steps.map((s) => (
          <li key={s.when}>
            <p className="timeline__when">{s.when}</p>
            <p className="timeline__what">{s.what}</p>
            <p className="body">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="note">You approve the schedule and the wording before we start.</p>
    </>
  );
}

/* ======================= Data-driven (Medical) ======================= */

function GenericView({ data }: { data: GenericCentre }) {
  if (data.kind === "timeline") {
    return (
      <>
        <ol className="timeline">
          {data.items.map((s) => (
            <li key={s.when + s.what}>
              <p className="timeline__when">{s.when}</p>
              <p className="timeline__what">{s.what}</p>
              <p className="body">{s.text}</p>
              {s.check && <p className="timeline__check">We check: {s.check}</p>}
            </li>
          ))}
        </ol>
        {data.note && <p className="note">{data.note}</p>}
      </>
    );
  }
  if (data.kind === "cards") {
    return (
      <>
        <ul className="procs grid" style={{ ["--min" as string]: "320px" }}>
          {data.items.map((c) => (
            <li key={c.title} className="card proc">
              <h3>{c.title}</h3>
              {c.code && <p className="proc__code">{c.code}</p>}
              <ul>{c.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </li>
          ))}
        </ul>
        {data.note && <p className="note">{data.note}</p>}
      </>
    );
  }
  if (data.kind === "log") {
    return (
      <>
        <ol className="calllog">
          {data.items.map((l) => (
            <li key={l.time + l.label}>
              <span className="calllog__time">{l.time}</span>
              <span className="calllog__kind">{l.label}</span>
              <span className="calllog__text">{l.text}</span>
            </li>
          ))}
        </ol>
        {data.note && <p className="note">{data.note}</p>}
      </>
    );
  }
  if (data.kind === "compare") {
    return (
      <>
        <div className={`cmp${data.even ? " cmp--even" : ""}`} role="table" aria-label={`${data.a} compared with ${data.b}`}>
          <div className="cmp__row vs__row--head" role="row">
            <span role="columnheader"><span className="sr-only">Compared</span></span>
            <span role="columnheader" className="cmp__a">{data.a}</span>
            <span role="columnheader" className="cmp__b">{data.b}</span>
          </div>
          {data.items.map((r) => (
            <div key={r.label} className="cmp__row" role="row">
              <span role="rowheader" className="cmp__label">{r.label}</span>
              <span role="cell" className="cmp__a">{r.a}</span>
              <span role="cell" className="cmp__b">{r.b}</span>
            </div>
          ))}
        </div>
        {data.note && <p className="note">{data.note}</p>}
      </>
    );
  }
  if (data.kind === "flow") {
    return (
      <>
        <ol className="flow">
          {data.items.map((s, i) => (
            <li key={s.when + s.stage} className="flow__step" style={{ ["--i" as string]: i }}>
              <p className="flow__when">{s.when}</p>
              <p className="flow__stage">{s.stage}</p>
              <p className="flow__text">{s.text}</p>
            </li>
          ))}
        </ol>
        {data.note && <p className="note">{data.note}</p>}
      </>
    );
  }
  return (
    <>
      <ul className="weights">
        {data.items.map((w) => (
          <li key={w.label} className="weights__row">
            <span className="weights__label">{w.label}</span>
            <span className="weights__track" aria-hidden="true"><span className="weights__fill" style={{ width: `${w.pct}%` }} /></span>
            <span className="weights__pct">{w.pct}%</span>
          </li>
        ))}
      </ul>
      {data.note && <p className="note">{data.note}</p>}
    </>
  );
}

const map: Record<Exclude<Centrepiece, "generic">, () => React.JSX.Element> = {
  "iv-note": IvNote,
  "billing-attachments": BillingAttachments,
  "ar-buckets": ArBuckets,
  "ppo-example": PpoExample,
  "frontdesk-log": FrontdeskLog,
  "treatment-rhythm": TreatmentRhythm,
  "solo-hats": SoloHats,
  "ortho-timeline": OrthoTimeline,
  "surgery-which-plan": SurgeryWhichPlan,
  "dso-scorecard": DsoScorecard,
  "pediatric-compare": PediatricCompare,
};

export default function CentrepieceView({ id, data }: { id: Centrepiece; data?: GenericCentre }) {
  if (id === "generic") return data ? <GenericView data={data} /> : null;
  const C = map[id];
  return <C />;
}
