"use client";

import { useState } from "react";
import { Frame, Readout, Segmented, Slider, useTicker } from "./kit";

/* ------------------------------------------------------------ New practices */
const LAUNCH = [
  { k: "Credentialing & payer enrollment", need: 5 },
  { k: "Medicare (PECOS)", need: 3 },
  { k: "EHR, clearinghouse, ERA/EFT", need: 2 },
  { k: "Fee schedule & test claims", need: 1 },
  { k: "Front desk training", need: 1 },
];
export function LaunchPlanner() {
  const [months, setMonths] = useState(4);
  const late = LAUNCH.filter((l) => l.need > months);
  return (
    <Frame title="How far away is opening day?" hint="Slide to your opening date." note="Typical lead times. Payers vary.">
      <Slider label="Opening in" value={months} min={1} max={9} onChange={setMonths} format={(v) => `${v} month${v > 1 ? "s" : ""}`} />
      <ul className="launch">
        {LAUNCH.map((l) => {
          const status = l.need > months ? "Behind: start today" : l.need === months ? "Start now" : `Start in ${months - l.need} mo`;
          return (
            <li key={l.k} className={l.need > months ? "is-late" : l.need === months ? "is-now" : ""}>
              <span>{l.k}</span>
              <span className="launch__s">{status}</span>
            </li>
          );
        })}
      </ul>
      <Readout
        code={late.length ? `${late.length} behind` : "On time"}
        text={late.length ? "Some payers may not be ready by opening. Start today, and we'll check retro-date rules with each payer." : "You have time, if credentialing starts on schedule."}
        tone={late.length ? "bad" : "good"}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ Small practices */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
export function CoverageWeek() {
  const [out, setOut] = useState<"in" | "out">("out");
  const [who, setWho] = useState<"solo" | "hbs">("solo");
  const sent = DAYS.map((_, i) => (who === "hbs" || out === "in" ? 1 : i === 0 ? 0.35 : 0));
  return (
    <Frame title="Claims sent this week" hint="Send your biller on vacation. Then switch to a team." note="Example week.">
      <Segmented label="Your biller" value={out} onChange={setOut} options={[{ value: "in", label: "In the office" }, { value: "out", label: "On vacation" }]} />
      <Segmented label="Who does billing" value={who} onChange={setWho} options={[{ value: "solo", label: "One in-house biller" }, { value: "hbs", label: "HBS team" }]} />
      <div className="week" aria-hidden="true">
        {DAYS.map((d, i) => (
          <span key={d}><i style={{ height: `${Math.max(4, sent[i] * 100)}%` }} className={sent[i] < 1 ? "is-low" : ""} />{d}</span>
        ))}
      </div>
      <Readout
        code={sent.every((v) => v === 1) ? "Every day" : "Paused"}
        text={sent.every((v) => v === 1) ? "Claims go out every business day, whoever is off." : "Billing stops until she's back, then goes out in a rush."}
        tone={sent.every((v) => v === 1) ? "good" : "bad"}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ Medical groups */
const SITES = [
  ["Northside", 24], ["Riverside", 27], ["Downtown", 58], ["Westfield", 31], ["Lakeview", 22], ["Hillcrest", 29],
  ["Oak Park", 26], ["Harbor", 41], ["Midtown", 25], ["Brookside", 28], ["Fairview", 23], ["Eastgate", 30],
] as const;
export function SiteGrid() {
  const [sel, setSel] = useState(2);
  const [name, ar] = SITES[sel];
  return (
    <Frame title="Days in AR, by location" hint="Tap a location." note="Example group of 12 locations.">
      <div className="sites">
        {SITES.map(([n, d], i) => (
          <button key={n} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={`${d > 45 ? "is-bad" : d > 35 ? "is-warn" : ""}${sel === i ? " is-on" : ""}`}>
            <span>{n}</span>
            <strong>{d}</strong>
          </button>
        ))}
      </div>
      <Readout
        code={`${name}: ${ar} days`}
        text={ar > 45 ? "Hidden in the group average. Found in week one, and the cause fixed for every site." : ar > 35 ? "Drifting. Denials checked by reason this week." : "On target."}
        tone={ar > 45 ? "bad" : ar > 35 ? "warn" : "good"}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ FQHC */
type Payer = "medicare" | "medicaid" | "mco" | "commercial" | "uninsured";
const PATHS: Record<Payer, { label: string; steps: string[]; code: string }> = {
  medicare: { label: "Medicare", steps: ["Qualifying visit", "FQHC claim with G-code", "PPS encounter rate"], code: "PPS" },
  medicaid: { label: "Medicaid", steps: ["Visit that counts under state rules", "Encounter claim", "State PPS / APM rate"], code: "State rate" },
  mco: { label: "Medicaid plan", steps: ["Plan pays its rate", "Gap to your PPS rate tracked", "Wraparound claimed from the state"], code: "Plan + wrap" },
  commercial: { label: "Commercial", steps: ["Line-item claim", "Contract rate checked", "Paid per service"], code: "Fee for service" },
  uninsured: { label: "Uninsured", steps: ["Income documented", "Sliding fee discount", "Patient balance"], code: "Sliding fee" },
};
export function PayerPath() {
  const [p, setP] = useState<Payer>("mco");
  const x = PATHS[p];
  return (
    <Frame title="One visit, five ways to be paid" hint="Pick the patient's coverage." note="Rules vary by state.">
      <Segmented label="Coverage" value={p} onChange={setP} options={(Object.keys(PATHS) as Payer[]).map((k) => ({ value: k, label: PATHS[k].label }))} />
      <ol className="path">
        {x.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
      <Readout code={x.code} text={p === "mco" ? "The step most health centers miss: the wraparound difference." : "Billed the way this payer pays health centers."} tone={p === "mco" ? "warn" : "good"} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Article 28 */
export function NoFaultClock() {
  const [days, setDays] = useState(30);
  const left = 45 - days;
  const tone = left < 0 ? "bad" : left <= 10 ? "warn" : "good";
  return (
    <Frame title="No-Fault filing clock" hint="How long ago was the treatment?" note="Common NY No-Fault filing limit: 45 days. Check current rules for each claim.">
      <div className="clock" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" className="clock__track" />
          <circle cx="60" cy="60" r="50" className={`clock__fill clock__fill--${tone}`} pathLength={45} strokeDasharray={`${Math.min(45, days)} 45`} transform="rotate(-90 60 60)" />
        </svg>
        <span className="clock__n">{left >= 0 ? left : 0}</span>
        <span className="clock__l">days left</span>
      </div>
      <Slider label="Days since treatment" value={days} min={0} max={60} onChange={setDays} format={(v) => `${v} days`} />
      <Readout
        code={left < 0 ? "Late" : left <= 10 ? "Send now" : "On track"}
        text={left < 0 ? "Past the usual limit. Only a documented reasonable excuse can save it." : left <= 10 ? "Records checked and the claim sent today." : "Records being gathered so the claim goes out complete."}
        tone={tone}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ MSOs & billing companies */
export function CapacityRace() {
  const [goLive, setGoLive] = useState(30);
  const hireMin = 90;
  const max = 200;
  return (
    <Frame title="New client goes live in…" hint="Slide to your client's start date." note="Hiring 90–180 days plus training. HBS: about 14 days.">
      <Slider label="Client starts in" value={goLive} min={7} max={180} onChange={setGoLive} format={(v) => `${v} days`} />
      <div className="race" aria-hidden="true">
        <span className="race__goal" style={{ left: `calc(56px + (100% - 56px) * ${goLive / max})` }} />
        <div><em>Hire</em><b><i className="is-hire" style={{ width: `${(hireMin / max) * 100}%` }} /></b></div>
        <div><em>HBS</em><b><i className="is-hbs" style={{ width: `${(14 / max) * 100}%` }} /></b></div>
      </div>
      <Readout
        code={goLive < 14 ? "Tight" : goLive < hireMin ? "HBS ready" : "Both ready"}
        text={goLive < 14 ? "Under two weeks: we'll start with the queues that can't wait." : goLive < hireMin ? "A new hire won't be in the seat yet. Our team will be." : "You have time to hire, and we can cover until they're trained."}
        tone={goLive < 14 ? "warn" : "good"}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ Care coordination */
const LOOP = ["Referral sent", "Authorization", "Booked", "Attended", "Notes back", "Loop closed"];
export function ReferralLoop() {
  const [at, setAt] = useState(2);
  const ref = useTicker(() => setAt((v) => (v + 1) % LOOP.length), 1500);
  const r = 70;
  return (
    <Frame frameRef={ref} title="One referral, closed loop" hint="Tap a stage." note="Example referral.">
      <div className="loop">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r={r} className="loop__ring" />
          <circle cx="100" cy="100" r={r} className="loop__done" pathLength={LOOP.length} strokeDasharray={`${at + 0.5} ${LOOP.length}`} transform="rotate(-90 100 100)" />
        </svg>
        {LOOP.map((s, i) => {
          const a = (i / LOOP.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <button
              key={s}
              type="button"
              className={`loop__node${i <= at ? " is-done" : ""}${i === at ? " is-on" : ""}`}
              style={{ left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%` }}
              onClick={() => setAt(i)}
              aria-pressed={i === at}
            >
              {s}
            </button>
          );
        })}
      </div>
      <Readout code={LOOP[at]} text={at === 2 ? "Day 6, not booked yet: member called today, appointment set." : at === LOOP.length - 1 ? "Coordinator told, next steps noted." : "On schedule."} tone={at === 2 ? "warn" : "good"} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Labs & imaging */
const FIELDS = [
  { k: "Patient & DOB", ok: true, fix: "" },
  { k: "Ordering provider signature", ok: true, fix: "" },
  { k: "Diagnosis supporting the test", ok: false, fix: "Request sent to the referring office, 9:14 am" },
  { k: "Insurance active", ok: true, fix: "" },
  { k: "Authorization", ok: false, fix: "Submitted to the radiology benefit manager" },
];
export function OrderCheck() {
  const [n, setN] = useState(0);
  const ref = useTicker(() => setN((v) => (v > FIELDS.length + 3 ? 0 : v + 1)), 800);
  const issues = FIELDS.filter((f, i) => i < n && !f.ok).length;
  return (
    <Frame frameRef={ref} title="Order #20418 · MRI lumbar spine" note="Example order.">
      <ul className="order">
        {FIELDS.map((f, i) => (
          <li key={f.k} className={i < n ? (f.ok ? "is-ok" : "is-bad") : ""}>
            <span>{f.k}</span>
            <span className="order__s">{i < n ? (f.ok ? "Complete" : f.fix) : "…"}</span>
          </li>
        ))}
      </ul>
      <Readout code={issues ? `${issues} fixed before the test` : "Checking"} text="Found at intake, not weeks later as a denial." tone={issues ? "warn" : "plain"} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Payers */
const QUEUES = [
  { k: "Authorization intake", target: 24, start: 31 },
  { k: "Provider inquiries", target: 4, start: 7 },
  { k: "Enrollment documents", target: 48, start: 70 },
  { k: "Provider data updates", target: 72, start: 90 },
];
export function QueueMeters() {
  const [t, setT] = useState(0);
  const ref = useTicker(() => setT((v) => (v >= 20 ? 0 : v + 1)), 400);
  const p = Math.min(1, t / 14);
  return (
    <Frame frameRef={ref} title="Turnaround vs target, hours" note="Example queues, against your SLAs.">
      <ul className="queues">
        {QUEUES.map((q) => {
          const now = Math.round(q.start - (q.start - q.target * 0.8) * p);
          const ok = now <= q.target;
          return (
            <li key={q.k}>
              <span>{q.k}</span>
              <span className="queues__bar" aria-hidden="true">
                <i style={{ width: `${(now / q.start) * 100}%` }} className={ok ? "is-ok" : ""} />
                <b style={{ left: `${(q.target / q.start) * 100}%` }} />
              </span>
              <span className={`queues__n${ok ? " is-ok" : ""}`}>{now}h</span>
            </li>
          );
        })}
      </ul>
      <Readout code="Every 24 hrs" text="Turnaround reported against target every day, and people moved to the queue that needs them." tone="good" />
    </Frame>
  );
}

