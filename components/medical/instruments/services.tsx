"use client";

import { useState } from "react";
import { Frame, Readout, Slider, useTicker } from "./kit";

/* ------------------------------------------------------------ Billing & RCM */
const CLAIM_STAGES = [
  { day: 0, name: "Visit", text: "Charges captured from the note before the patient leaves." },
  { day: 1, name: "Scrubbed", text: "AI checks codes, modifiers and payer rules. A biller fixes 2 issues." },
  { day: 1, name: "Sent", text: "Claim sent to the clearinghouse the next business day." },
  { day: 2, name: "Accepted", text: "Payer accepted the claim. No rejection to chase." },
  { day: 14, name: "Paid", text: "Payment received and checked against your contracted rate." },
  { day: 15, name: "Posted", text: "Posted to the patient's account. Balance billed the same day." },
];
export function ClaimTracker() {
  const [i, setI] = useState(0);
  const ref = useTicker(() => setI((v) => (v + 1) % (CLAIM_STAGES.length + 2)), 1600);
  const at = Math.min(i, CLAIM_STAGES.length - 1);
  const s = CLAIM_STAGES[at];
  return (
    <Frame frameRef={ref} title="One claim, followed through" hint="Tap any step to see what happens there." note="Example claim. Payer timing varies.">
      <ol className="claim">
        {CLAIM_STAGES.map((st, n) => (
          <li key={st.name} className={n < at ? "is-done" : n === at ? "is-now" : ""}>
            <button type="button" onClick={() => setI(n)} aria-current={n === at ? "step" : undefined}>
              <span className="claim__dot" aria-hidden="true" />
              <span className="claim__name">{st.name}</span>
              <span className="claim__day">Day {st.day}</span>
            </button>
          </li>
        ))}
      </ol>
      <Readout code={`Day ${s.day}`} text={s.text} tone={s.name === "Posted" ? "good" : "plain"} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Coding & audits */
const NOTE_BITS = [
  { id: "time", text: "Total time on the date of the visit: 34 minutes", code: "99214", why: "Office visit, established patient, by time: 30–39 minutes.", tone: "good" as const },
  { id: "dm", text: "type 2 diabetes with hyperglycemia", code: "E11.65", why: "The note names the complication, so the more specific code is used.", tone: "good" as const },
  { id: "htn", text: "hypertension, controlled on lisinopril", code: "I10", why: "Documented and managed today, so it's coded.", tone: "good" as const },
  { id: "knee", text: "knee pain", code: "Query", why: "Which knee? Laterality is missing. A coder asks the provider before billing.", tone: "warn" as const },
];
export function NoteToCodes() {
  const [sel, setSel] = useState("time");
  const b = NOTE_BITS.find((x) => x.id === sel)!;
  const mark = (id: string) => {
    const x = NOTE_BITS.find((n) => n.id === id)!;
    return (
      <button type="button" className={`note__mark note__mark--${x.tone}${sel === id ? " is-on" : ""}`} onClick={() => setSel(id)} aria-pressed={sel === id}>
        {x.text}
      </button>
    );
  };
  return (
    <Frame title="From the note to the codes" hint="Tap the highlighted parts of the note.">
      <div className="note">
        <p className="note__head">Progress note · established patient</p>
        <p>
          58-year-old seen for follow-up of {mark("dm")} and {mark("htn")}. A1c reviewed, metformin increased. Also reports {mark("knee")} for two weeks.
          {" "}{mark("time")}.
        </p>
      </div>
      <Readout code={b.code} text={b.why} tone={b.tone} />
    </Frame>
  );
}

/* ------------------------------------------------------------ AR & denials */
const DENIALS = [
  { carc: "CO-16", reason: "Missing information", fix: "Add the missing detail and resubmit as a corrected claim.", time: "Same week" },
  { carc: "CO-197", reason: "No authorization on file", fix: "Find the authorization or request a retro auth, then appeal.", time: "Within 7 days" },
  { carc: "CO-50", reason: "Not medically necessary", fix: "Appeal with the notes and the payer's own policy criteria.", time: "Appeal window: check the payer" },
  { carc: "CO-4", reason: "Modifier missing or wrong", fix: "Correct the modifier from the note and resubmit.", time: "Same week" },
  { carc: "CO-29", reason: "Filing limit passed", fix: "Send proof of timely filing if we have it. If not, it's a write-off, and the cause is fixed.", time: "Today" },
];
export function DenialTriage() {
  const [sel, setSel] = useState(0);
  const d = DENIALS[sel];
  return (
    <Frame title="This morning's denials" hint="Pick a denial to see what we do with it." note="Common denial reason codes (CARC). Every payer adds its own rules.">
      <ul className="denials">
        {DENIALS.map((x, n) => (
          <li key={x.carc}>
            <button type="button" className={n === sel ? "is-on" : ""} aria-pressed={n === sel} onClick={() => setSel(n)}>
              <span className="denials__code">{x.carc}</span>
              <span>{x.reason}</span>
            </button>
          </li>
        ))}
      </ul>
      <Readout code={d.time} text={d.fix} tone={d.carc === "CO-29" ? "bad" : "good"} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Credentialing */
const PAYERS = [
  { name: "Medicare (PECOS)", start: 38, need: 60, state: "In review" },
  { name: "State Medicaid", start: 51, need: 90, state: "Documents accepted" },
  { name: "Commercial plan A", start: 74, need: 90, state: "Contract sent" },
  { name: "Commercial plan B", start: 22, need: 120, state: "Called payer today" },
  { name: "Commercial plan C", start: 90, need: 90, state: "Approved" },
];
export function PayerTracker() {
  const [extra, setExtra] = useState(0);
  const ref = useTicker(() => setExtra((v) => (v >= 30 ? 0 : v + 1)), 450);
  return (
    <Frame frameRef={ref} title="Dr. Patel: enrollment tracker" hint="Each payer, tracked to the day." note="Example provider. Payer timelines vary.">
      <ul className="payers">
        {PAYERS.map((p) => {
          const d = Math.min(p.need, p.start + extra);
          const done = d >= p.need;
          return (
            <li key={p.name}>
              <span className="payers__name">{p.name}</span>
              <span className="payers__bar" aria-hidden="true"><i style={{ width: `${(d / p.need) * 100}%` }} className={done ? "is-done" : ""} /></span>
              <span className={`payers__state${done ? " is-done" : ""}`}>{done ? "Approved" : `Day ${d} · ${p.state}`}</span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* ------------------------------------------------------------ Prior auth & eligibility */
const TOMORROW = [
  { t: "8:30", who: "New patient", check: "Coverage active", auth: "No auth needed", ok: true },
  { t: "9:15", who: "Follow-up", check: "Plan changed Jan 1", auth: "New plan verified", ok: true },
  { t: "10:00", who: "MRI, lumbar", check: "Coverage active", auth: "Auth approved 2:40 pm", ok: true },
  { t: "11:30", who: "Injection", check: "Coverage active", auth: "Auth pending: payer called", ok: false },
  { t: "1:00", who: "Annual visit", check: "Copay $25 noted", auth: "No auth needed", ok: true },
];
export function TomorrowCheck() {
  const [n, setN] = useState(0);
  const ref = useTicker(() => setN((v) => (v > TOMORROW.length + 2 ? 0 : v + 1)), 900);
  return (
    <Frame frameRef={ref} title="Tomorrow's schedule, checked today" note="Example schedule.">
      <ul className="sched">
        {TOMORROW.map((r, i) => {
          const shown = i < n;
          return (
            <li key={r.t} className={shown ? (r.ok ? "is-ok" : "is-wait") : ""}>
              <span className="sched__t">{r.t}</span>
              <span className="sched__who">{r.who}</span>
              <span className="sched__res">{shown ? `${r.check} · ${r.auth}` : "Checking…"}</span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* ------------------------------------------------------------ MIPS */
export function MipsEstimator() {
  const [q, setQ] = useState(70);
  const [c, setC] = useState(60);
  const [pi, setPi] = useState(80);
  const [ia, setIa] = useState(100);
  const score = Math.round(q * 0.3 + c * 0.3 + pi * 0.25 + ia * 0.15);
  const tone = score < 75 ? "bad" : score === 75 ? "plain" : "good";
  const text =
    score < 75
      ? `${75 - score} point${75 - score === 1 ? "" : "s"} short: a Medicare Part B payment cut of up to 9%, scaled by how far below.`
      : score === 75
        ? "Exactly at the threshold: no payment adjustment."
        : "Above the threshold: a positive adjustment, set by CMS each year.";
  const angle = (score / 100) * 180;
  return (
    <Frame title="Estimate your MIPS score" hint="Move each category to see your final score." note="Simplified: 2026 weights, no bonuses or reweighting. Not a CMS score.">
      <div className="gauge" aria-hidden="true">
        <svg viewBox="0 0 200 110">
          <path d="M10 100 A90 90 0 0 1 190 100" className="gauge__track" />
          <path d="M10 100 A90 90 0 0 1 190 100" className={`gauge__fill gauge__fill--${tone}`} pathLength={180} strokeDasharray={`${angle} 180`} />
          <line x1="100" y1="22" x2="100" y2="0" className="gauge__mark" transform={`rotate(${(75 / 100) * 180 - 90} 100 100)`} />
        </svg>
        <span className="gauge__value">{score}</span>
        <span className="gauge__label">75 = threshold</span>
      </div>
      <div className="ins-grid2">
        <Slider label="Quality · 30%" value={q} min={0} max={100} onChange={setQ} />
        <Slider label="Cost · 30%" value={c} min={0} max={100} onChange={setC} />
        <Slider label="Interoperability · 25%" value={pi} min={0} max={100} onChange={setPi} />
        <Slider label="Improvement · 15%" value={ia} min={0} max={100} onChange={setIa} />
      </div>
      <Readout code={`${score} pts`} text={text} tone={tone} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Virtual medical assistants */
const INBOX = [
  { k: "Voicemails", start: 14, needsYou: 0 },
  { k: "Portal messages", start: 23, needsYou: 2 },
  { k: "Refill requests", start: 9, needsYou: 1 },
  { k: "Faxes & referrals", start: 6, needsYou: 0 },
];
export function InboxZero() {
  const [t, setT] = useState(0);
  const ref = useTicker(() => setT((v) => (v >= 24 ? 0 : v + 1)), 380);
  const p = Math.min(1, t / 18);
  const clock = `${8 + Math.floor((t * 5) / 60)}:${String((t * 5) % 60).padStart(2, "0")} am`;
  return (
    <Frame frameRef={ref} title={`Your inbox at ${clock}`} note="Example morning. Clinical decisions always go to you.">
      <ul className="inbox">
        {INBOX.map((r) => {
          const left = Math.round(r.needsYou + (r.start - r.needsYou) * (1 - p));
          return (
            <li key={r.k}>
              <span className="inbox__k">{r.k}</span>
              <span className="inbox__n">{left}</span>
              <span className="inbox__s">{left === r.needsYou ? (r.needsYou ? "Waiting for you" : "Done") : "Being handled"}</span>
            </li>
          );
        })}
      </ul>
      <Readout code="3 left" text="Only the messages that need a clinician are left for you, with a summary on top." tone="good" />
    </Frame>
  );
}
