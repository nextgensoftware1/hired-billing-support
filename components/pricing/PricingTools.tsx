"use client";

import Link from "next/link";
import { useState } from "react";
import { IN_HOUSE_FRONT_DESK_HOURLY, rcm, roles, software, WEEKS_PER_MONTH } from "@/lib/pricing";

type Practice = "dental" | "medical";
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

function PracticeSwitch({ value, onChange }: { value: Practice; onChange: (v: Practice) => void }) {
  return (
    <div className="pr-seg" role="radiogroup" aria-label="Practice type">
      {(["dental", "medical"] as const).map((p) => (
        <button key={p} type="button" role="radio" aria-checked={value === p} className={value === p ? "is-on" : ""} onClick={() => onChange(p)}>
          {p === "dental" ? "Dental practice" : "Medical practice"}
        </button>
      ))}
    </div>
  );
}

/* ---------- Hero: what one specialist costs vs in-house ---------- */
export function TeamCalculator() {
  const [practice, setPractice] = useState<Practice>("dental");
  const [roleId, setRoleId] = useState("front-desk");
  const [hours, setHours] = useState(20);
  const [inHouse, setInHouse] = useState(IN_HOUSE_FRONT_DESK_HOURLY);
  const role = roles[practice].find((r) => r.id === roleId) ?? roles[practice][0];
  const monthHours = hours * WEEKS_PER_MONTH;
  const hbs = role.rate * monthHours;
  const theirs = inHouse * monthHours;
  const save = Math.max(0, theirs - hbs);
  const monthlySave = Math.round(save);
  const pct = theirs > 0 ? Math.round((save / theirs) * 100) : 0;
  return (
    <figure className="pr-calc">
      <figcaption className="pr-calc__title">What one specialist costs</figcaption>
      <PracticeSwitch value={practice} onChange={setPractice} />
      <label className="pr-field">
        <span>Role</span>
        <select id="calc-role" value={role.id} onChange={(e) => setRoleId(e.target.value)}>
          {roles[practice].map((r) => <option key={r.id} value={r.id}>{r.name} · ${r.rate}/hr</option>)}
        </select>
      </label>
      <label className="pr-field">
        <span>Hours a week <output>{hours} hrs</output></span>
        <input id="calc-hours" type="range" min={20} max={40} step={5} value={hours} onChange={(e) => setHours(Number(e.target.value))} style={{ ["--pct" as string]: `${((hours - 20) / 20) * 100}%` }} />
      </label>
      <label className="pr-field">
        <span>What you pay in-house, per hour with benefits</span>
        <span className="pr-money">
          <span aria-hidden="true">$</span>
          <input id="calc-inhouse" type="number" inputMode="decimal" min={0} step={0.5} value={inHouse} onChange={(e) => setInHouse(Math.max(0, Number(e.target.value) || 0))} />
        </span>
      </label>
      <div className="pr-calc__out" aria-live="polite">
        <div><span>In-house</span><strong>{money(theirs)}<small>/mo</small></strong></div>
        <div className="is-hbs"><span>HBS specialist</span><strong>{money(hbs)}<small>/mo</small></strong></div>
      </div>
      <p className="pr-calc__save">
        You save <strong>{money(monthlySave)}</strong> a month ({pct}%), <strong>{money(monthlySave * 12)}</strong> a year.
      </p>
      <Link className="btn btn--primary pr-calc__cta" href={`/hire?role=${role.id}&practice=${practice}&hours=${hours}`}>
        Hire this specialist
      </Link>
      <p className="pr-note">
        The in-house figure starts at the US median front-desk wage plus employer benefits (BLS). Change it to what you pay. Your
        rate is confirmed in writing before work starts.
      </p>
    </figure>
  );
}

/* ---------- Role list with the dental / medical switch ---------- */
export function RoleList() {
  const [practice, setPractice] = useState<Practice>("dental");
  return (
    <>
      <div className="pr-roles__bar">
        <PracticeSwitch value={practice} onChange={setPractice} />
        <p>Same rates for dental and medical. 20 hours a week minimum per specialist.</p>
      </div>
      <ul className="pr-roles">
        {roles[practice].map((r) => (
          <li key={r.id}>
            <div>
              <h3>{r.name}</h3>
              <p>{r.does}</p>
            </div>
            <p className="pr-roles__rate"><strong>${r.rate}</strong>/hr</p>
            <Link href={`/hire?role=${r.id}&practice=${practice}`} className="pr-roles__hire" aria-label={`Hire a ${r.name}`}>Hire</Link>
          </li>
        ))}
      </ul>
      <p className="pr-soft">
        Works inside {software[practice].join(", ")}, and other systems. Ask us on your consultation call.
      </p>
    </>
  );
}

/* ---------- RCM fee calculator ---------- */
export function RcmCalculator() {
  const [collections, setCollections] = useState(40000);
  const [providers, setProviders] = useState(2);
  const [startup, setStartup] = useState(false);
  const pct = collections * rcm.percent;
  const min = startup ? providers * rcm.startupPerProvider : 0;
  const fee = Math.max(pct, min);
  const custom = collections > rcm.customQuoteOver;
  return (
    <div className="pr-rcmcalc">
      <p className="pr-rcmcalc__title">Your monthly RCM fee</p>
      <div className="pr-seg" role="radiogroup" aria-label="Practice stage">
        <button type="button" role="radio" aria-checked={!startup} className={!startup ? "is-on" : ""} onClick={() => setStartup(false)}>Established</button>
        <button type="button" role="radio" aria-checked={startup} className={startup ? "is-on" : ""} onClick={() => setStartup(true)}>Open less than 12 months</button>
      </div>
      <label className="pr-field">
        <span>Monthly collections <output>{money(collections)}{collections >= 150000 ? "+" : ""}</output></span>
        <input id="rcm-coll" type="range" min={2000} max={150000} step={1000} value={collections} onChange={(e) => setCollections(Number(e.target.value))} style={{ ["--pct" as string]: `${((collections - 2000) / 148000) * 100}%` }} />
      </label>
      {startup && (
        <label className="pr-field">
          <span>Billing providers <output>{providers}</output></span>
          <input id="rcm-prov" type="range" min={1} max={10} value={providers} onChange={(e) => setProviders(Number(e.target.value))} style={{ ["--pct" as string]: `${((providers - 1) / 9) * 100}%` }} />
        </label>
      )}
      {custom ? (
        <p className="pr-rcmcalc__fee"><strong>Custom quote</strong> Practices collecting over $100,000 a month get a custom rate.</p>
      ) : (
        <p className="pr-rcmcalc__fee">
          <strong>{money(fee)}<small>/mo</small></strong>
          {startup && min > pct
            ? `5% would be ${money(pct)}, so the ${money(min)} minimum (${providers} × $200) applies.`
            : `5% of ${money(collections)}${startup ? `, above the ${money(min)} minimum` : ", no minimum"}.`}
        </p>
      )}
      <Link className="btn btn--primary" href={custom ? "/request-a-call?topic=custom-quote" : `/free-audit?plan=${startup ? "startup" : "rcm"}`}>
        {custom ? "Get a custom quote" : startup ? "Start my practice right" : "Get my RCM quote"}
      </Link>
    </div>
  );
}
