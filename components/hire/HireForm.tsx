"use client";

import { useEffect, useState } from "react";
import { roles, WEEKS_PER_MONTH } from "@/lib/pricing";
import { HOURS, STARTS, validateHire, type HireInput } from "@/lib/hire/validation";

type Practice = "dental" | "medical";
type Errors = Partial<Record<keyof HireInput, string>>;

/**
 * Hire Now form. Reads ?practice=, ?role= and ?hours= from the link (the Pricing
 * page buttons send them), so the visitor's choice is already filled in.
 * NEXT_PUBLIC_HBS_DEMO=1 is only set for the clickable preview, where there is no server.
 */
const demo = process.env.NEXT_PUBLIC_HBS_DEMO === "1";

export default function HireForm() {
  const [practice, setPractice] = useState<Practice>("dental");
  const [role, setRole] = useState("front-desk");
  const [hours, setHours] = useState<number>(20);
  const [start, setStart] = useState<HireInput["start"]>("2-weeks");
  const [f, setF] = useState({ full_name: "", email: "", phone: "", business_name: "", software: "", notes: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("practice") === "medical" ? "medical" : q.get("practice") === "dental" ? "dental" : null;
    if (p) setPractice(p);
    const r = q.get("role");
    if (r && roles[p ?? "dental"].some((x) => x.id === r)) setRole(r);
    const h = Number(q.get("hours"));
    if (HOURS.includes(h as (typeof HOURS)[number])) setHours(h);
  }, []);

  const list = roles[practice];
  const chosen = list.find((r) => r.id === role) ?? list[0];
  const monthly = Math.round(chosen.rate * hours * WEEKS_PER_MONTH);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body: Partial<HireInput> = { practice, role: chosen.id, hours, start, ...f };
    const errs = validateHire(body);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`hire-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    if (demo) {
      setTimeout(() => setState("sent"), 600);
      return;
    }
    try {
      const res = await fetch("/api/hire", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) setState("sent");
      else {
        if (data.errors) setErrors(data.errors);
        setState("failed");
      }
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div className="hf-done" role="status">
        <h2>Request received.</h2>
        <p>
          We&apos;ll email you within one business day with a candidate plan for your {chosen.name.toLowerCase()} and a written rate.
          {demo && " (Preview only: nothing was sent.)"}
        </p>
      </div>
    );
  }

  const field = (k: keyof typeof f, label: string, opts: { type?: string; required?: boolean; auto?: string; hint?: string } = {}) => (
    <label className="hf-field">
      <span>{label}{opts.required ? "" : <em> (optional)</em>}</span>
      <input
        id={`hire-${k}`}
        type={opts.type ?? "text"}
        autoComplete={opts.auto}
        value={f[k]}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
        aria-invalid={Boolean(errors[k as keyof HireInput])}
        aria-describedby={errors[k as keyof HireInput] ? `hire-${k}-err` : undefined}
      />
      {opts.hint && <small>{opts.hint}</small>}
      {errors[k as keyof HireInput] && <small id={`hire-${k}-err`} className="hf-err">{errors[k as keyof HireInput]}</small>}
    </label>
  );

  return (
    <form className="hf" onSubmit={submit} noValidate>
      <fieldset className="hf-step">
        <legend><span>1</span> Who do you need?</legend>
        <div className="hf-seg" role="radiogroup" aria-label="Practice type">
          {(["dental", "medical"] as const).map((p) => (
            <button key={p} type="button" role="radio" aria-checked={practice === p} className={practice === p ? "is-on" : ""}
              onClick={() => { setPractice(p); if (!roles[p].some((r) => r.id === role)) setRole(roles[p][0].id); }}>
              {p === "dental" ? "Dental practice" : "Medical practice"}
            </button>
          ))}
        </div>
        <div className="hf-roles" role="radiogroup" aria-label="Role">
          {list.map((r) => (
            <button key={r.id} id={r.id === chosen.id ? "hire-role" : undefined} type="button" role="radio" aria-checked={chosen.id === r.id}
              className={chosen.id === r.id ? "is-on" : ""} onClick={() => setRole(r.id)}>
              <strong>{r.name}</strong>
              <span>{r.does}</span>
              <em>${r.rate}/hr</em>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="hf-step">
        <legend><span>2</span> How much, and from when?</legend>
        <div className="hf-two">
          <div>
            <p className="hf-label">Hours a week</p>
            <div className="hf-seg" role="radiogroup" aria-label="Hours a week">
              {HOURS.map((h) => (
                <button key={h} type="button" role="radio" aria-checked={hours === h} className={hours === h ? "is-on" : ""} onClick={() => setHours(h)}>{h} hrs</button>
              ))}
            </div>
          </div>
          <label className="hf-field">
            <span>Start</span>
            <select id="hire-start" value={start} onChange={(e) => setStart(e.target.value as HireInput["start"])}>
              {STARTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
        </div>
        {field("software", practice === "dental" ? "Practice software (e.g. Dentrix, Open Dental)" : "EHR / PM system (e.g. athenahealth, eClinicalWorks)")}
      </fieldset>

      <fieldset className="hf-step">
        <legend><span>3</span> Where do we send the plan?</legend>
        <div className="hf-two">
          {field("full_name", "Full name", { required: true, auto: "name" })}
          {field("business_name", "Practice name", { required: true, auto: "organization" })}
          {field("email", "Work email", { type: "email", required: true, auto: "email" })}
          {field("phone", "Phone", { type: "tel", auto: "tel" })}
        </div>
        <label className="hf-field">
          <span>Anything we should know? <em>(optional)</em></span>
          <textarea id="hire-notes" rows={3} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
        </label>
        <label className="hf-hp" aria-hidden="true">
          Website <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
        </label>
      </fieldset>

      <div className="hf-submit">
        <p className="hf-sum" aria-live="polite">
          <strong>{chosen.name}</strong>, {hours} hrs a week: about <strong>${monthly.toLocaleString("en-US")}/mo</strong>
          <span>Final rate confirmed in writing before work starts. BAA signed before we see patient data.</span>
        </p>
        <button className="btn btn--primary btn--lg" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Hire Now"}
        </button>
        {state === "failed" && <p className="hf-err" role="alert">That didn&apos;t send. Check the fields above, or call +1 607 292 2092.</p>}
      </div>
    </form>
  );
}
