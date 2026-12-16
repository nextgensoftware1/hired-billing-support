"use client";

import { useState } from "react";
import { Frame, Readout, Segmented, Slider } from "./kit";

/* ------------------------------------------------------------ Psychiatry */
export function SessionCoder() {
  const [min, setMin] = useState(50);
  const [em, setEm] = useState<"no" | "yes">("no");
  const plain = min < 16 ? null : min <= 37 ? "90832" : min <= 52 ? "90834" : "90837";
  const addon = min < 16 ? null : min <= 37 ? "90833" : min <= 52 ? "90836" : "90838";
  const code = em === "yes" ? (addon ? `E/M + ${addon}` : "E/M only") : plain ?? "Not billable";
  const band = min < 16 ? "under 16 minutes" : min <= 37 ? "16–37 minutes" : min <= 52 ? "38–52 minutes" : "53 minutes or more";
  const near = min === 52 || min === 37 ? " One more minute changes the code." : "";
  return (
    <Frame title="Session time → code" hint="Slide the psychotherapy time. Add med management if it was both.">
      <Slider label="Psychotherapy time" value={min} min={10} max={75} onChange={setMin} format={(v) => `${v} min`} />
      <Segmented
        label="Was there an E/M visit too?"
        value={em}
        onChange={setEm}
        options={[
          { value: "no", label: "Therapy only" },
          { value: "yes", label: "With med management" },
        ]}
      />
      <Readout
        code={code}
        text={min < 16 ? "Under 16 minutes of psychotherapy can't be billed as a psychotherapy code." : `Psychotherapy ${band}.${em === "yes" ? " Add-on code billed with the E/M; therapy time kept separate." : ""}${near}`}
        tone={min < 16 ? "bad" : near ? "warn" : "good"}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------ Orthopedics */
export function GlobalPeriod() {
  const [day, setDay] = useState(30);
  const [related, setRelated] = useState<"yes" | "no">("yes");
  let code = "";
  let text = "";
  let tone: "good" | "warn" | "plain" = "good";
  if (day < 0) {
    code = "E/M + 57";
    text = "The visit where surgery was decided. Billed with modifier 57 so it isn't bundled.";
  } else if (day === 0) {
    code = "Surgery";
    text = "Procedure billed with laterality (RT/LT). The 90-day global period starts.";
    tone = "plain";
  } else if (day <= 90) {
    if (related === "yes") {
      code = "Included";
      text = `Day ${day} of 90. Routine post-op care is part of the surgery fee: no charge.`;
      tone = "plain";
    } else {
      code = "E/M + 24";
      text = `Day ${day} of 90, but a new problem. Billed with modifier 24 and its own diagnosis.`;
    }
  } else {
    code = "Billed normally";
    text = "The global period has ended. Visits are billed as usual.";
  }
  return (
    <Frame title="Knee surgery: the 90-day global" hint="Move the visit day. Change whether it's about the surgery." note="Major surgery, 90-day global, as commonly applied.">
      <div className="global" aria-hidden="true">
        <div className="global__bar"><i style={{ left: `${((Math.max(-5, Math.min(100, day)) + 5) / 105) * 100}%` }} /></div>
        <div className="global__labels"><span>Decision</span><span>Surgery</span><span>Day 90</span></div>
      </div>
      <Slider label="Visit day" value={day} min={-1} max={100} onChange={setDay} format={(v) => (v < 0 ? "Day before" : v === 0 ? "Surgery day" : `Day ${v}`)} />
      <Segmented
        label="Is this visit about the surgery?"
        value={related}
        onChange={setRelated}
        options={[
          { value: "yes", label: "About the surgery" },
          { value: "no", label: "A new problem" },
        ]}
      />
      <Readout code={code} text={text} tone={tone} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Cardiology */
type Test = "echo" | "ecg" | "stress";
const CARDIO: Record<Test, { name: string; office: [string, string]; hospital: [string, string] }> = {
  echo: { name: "Echo", office: ["93306", "Global: your equipment, your read."], hospital: ["93306-26", "Your reading only. The hospital bills the technical part."] },
  ecg: { name: "ECG", office: ["93000", "Tracing and interpretation."], hospital: ["93010", "Interpretation and report only."] },
  stress: { name: "Stress test", office: ["93015", "Global, or 93016/93017/93018 if the payer wants components."], hospital: ["93016 + 93018", "Your supervision and your report."] },
};
export function SiteSplit() {
  const [test, setTest] = useState<Test>("echo");
  const [site, setSite] = useState<"office" | "hospital">("hospital");
  const [code, text] = CARDIO[test][site];
  return (
    <Frame title="Same test, different claim" hint="Pick the test and where it was done." note="Common patterns. Contracts and payer rules decide.">
      <Segmented label="Test" value={test} onChange={setTest} options={(Object.keys(CARDIO) as Test[]).map((k) => ({ value: k, label: CARDIO[k].name }))} />
      <Segmented
        label="Where was it done?"
        value={site}
        onChange={setSite}
        options={[
          { value: "office", label: "In your office" },
          { value: "hospital", label: "At the hospital" },
        ]}
      />
      <div className="split" aria-hidden="true">
        <span className={site === "office" ? "is-on" : ""}>Technical</span>
        <span className="is-on">Professional</span>
      </div>
      <Readout code={code} text={text} />
    </Frame>
  );
}

/* ------------------------------------------------------------ OB/GYN */
export function MaternitySplit() {
  const [changed, setChanged] = useState<"no" | "yes">("yes");
  const [visits, setVisits] = useState(5);
  let code = "59400 / 59510";
  let text = "Same plan all along: one global fee after delivery (vaginal or cesarean), covering routine prenatal and postpartum care.";
  if (changed === "yes") {
    if (visits <= 3) {
      code = "E/M × " + visits;
      text = `${visits} prenatal visit${visits === 1 ? "" : "s"} under the old plan: billed as office visits. The new plan gets the rest.`;
    } else if (visits <= 6) {
      code = "59425";
      text = `${visits} prenatal visits under the old plan: billed as antepartum care, 4–6 visits.`;
    } else {
      code = "59426";
      text = `${visits} prenatal visits under the old plan: billed as antepartum care, 7 or more visits.`;
    }
  }
  return (
    <Frame title="When insurance changes mid-pregnancy" hint="Say whether the plan changed, then count the visits before it did." note="Codes as commonly applied. Payer rules decide.">
      <Segmented
        label="Did insurance change during the pregnancy?"
        value={changed}
        onChange={setChanged}
        options={[
          { value: "no", label: "Same plan" },
          { value: "yes", label: "Plan changed" },
        ]}
      />
      {changed === "yes" && <Slider label="Prenatal visits under the old plan" value={visits} min={1} max={12} onChange={setVisits} />}
      <div className="preg" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <i key={i} className={changed === "yes" && i < visits ? "is-a" : "is-b"} />
        ))}
      </div>
      <Readout code={code} text={text} />
    </Frame>
  );
}

/* ------------------------------------------------------------ Endocrinology */
const AUTHS = [
  { who: "GLP-1 · patient A", expires: 12 },
  { who: "CGM sensors · patient B", expires: 19 },
  { who: "Insulin pump supplies · patient C", expires: 33 },
  { who: "GLP-1 · patient D", expires: 47 },
];
export function RenewalWatch() {
  const [ahead, setAhead] = useState(0);
  return (
    <Frame title="Authorizations about to expire" hint="Move forward in time. Renewals go out 14 days early." note="Example patients.">
      <Slider label="Days from today" value={ahead} min={0} max={45} onChange={setAhead} format={(v) => (v ? `+${v} days` : "Today")} />
      <ul className="auths">
        {AUTHS.map((a) => {
          const left = a.expires - ahead;
          const state = left <= 0 ? "Renewed" : left <= 14 ? "Renewal sent" : `${left} days left`;
          return (
            <li key={a.who} className={left <= 0 ? "is-done" : left <= 14 ? "is-sent" : ""}>
              <span>{a.who}</span>
              <span className="auths__bar" aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, (left / 50) * 100))}%` }} /></span>
              <span className="auths__state">{state}</span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* ------------------------------------------------------------ Neurology */
const NCS = ["95907", "95907", "95908", "95908", "95909", "95909", "95910", "95910", "95911", "95911", "95912", "95912", "95913", "95913"];
export function NcsCounter() {
  const [n, setN] = useState(6);
  const [emg, setEmg] = useState<"none" | "limited" | "complete">("complete");
  const range = n <= 2 ? "1–2" : n >= 13 ? "13 or more" : `${n % 2 ? n : n - 1}–${n % 2 ? n + 1 : n}`;
  const emgCode = emg === "none" ? "" : emg === "limited" ? " + 95885" : " + 95886";
  return (
    <Frame title="Nerve conduction: count, then code" hint="Set how many nerve studies the report lists." note="Codes as commonly applied. EMG add-ons per extremity.">
      <div className="nerves" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => <i key={i} className={i < n ? "is-on" : ""} />)}
      </div>
      <Slider label="Nerve conduction studies" value={n} min={1} max={14} onChange={setN} />
      <Segmented
        label="Needle EMG"
        value={emg}
        onChange={setEmg}
        options={[
          { value: "none", label: "No EMG" },
          { value: "limited", label: "Limited" },
          { value: "complete", label: "Complete" },
        ]}
      />
      <Readout code={`${NCS[n - 1]}${emgCode}`} text={`${range} studies.${emg !== "none" ? " EMG billed as an add-on, per extremity." : ""}`} />
    </Frame>
  );
}
