"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cta } from "@/lib/dental/site";

/**
 * Hire in-house vs HBS. Uses the company's stated range: HBS costs
 * 50–60% less than hiring in-house. Inputs default to editable examples.
 */
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function SavingsCalculator() {
  const [people, setPeople] = useState(1);
  const [salary, setSalary] = useState(45000);
  const [overhead, setOverhead] = useState(25);
  const id = useId();

  const inHouse = people * salary * (1 + overhead / 100);
  const hbsLow = inHouse * 0.4; // 60% less
  const hbsHigh = inHouse * 0.5; // 50% less
  const saveLow = inHouse - hbsHigh;
  const saveHigh = inHouse - hbsLow;
  const maxBar = inHouse || 1;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <h2 className="calc__heading">What would one more hire cost you?</h2>
        <p className="calc__intro">Change the numbers to match your office. Nothing is sent anywhere.</p>

        <div className="calc__field">
          <label htmlFor={`${id}-people`}>People you&apos;d need to hire</label>
          <div className="calc__stepper">
            <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))} aria-label="One fewer person">−</button>
            <output id={`${id}-people`} aria-live="polite">{people}</output>
            <button type="button" onClick={() => setPeople((p) => Math.min(10, p + 1))} aria-label="One more person">+</button>
          </div>
        </div>

        <div className="calc__field">
          <label htmlFor={`${id}-salary`}>
            Salary per person <strong>{usd(salary)}</strong>
          </label>
          <input id={`${id}-salary`} type="range" min={30000} max={90000} step={1000} value={salary} onChange={(e) => setSalary(+e.target.value)} />
        </div>

        <div className="calc__field">
          <label htmlFor={`${id}-overhead`}>
            Payroll taxes, benefits and training <strong>{overhead}%</strong>
          </label>
          <input id={`${id}-overhead`} type="range" min={10} max={45} step={1} value={overhead} onChange={(e) => setOverhead(+e.target.value)} />
        </div>
      </div>

      <div className="calc__result" aria-live="polite">
        <div className="calc__bars">
          <div className="calc__bar">
            <span className="calc__barlabel">Hiring in-house</span>
            <span className="calc__track"><span className="calc__fill calc__fill--house" style={{ width: "100%" }} /></span>
            <span className="calc__amount">{usd(inHouse)}<small> a year</small></span>
          </div>
          <div className="calc__bar">
            <span className="calc__barlabel">With HBS</span>
            <span className="calc__track">
              <span className="calc__fill calc__fill--hbs" style={{ width: `${(hbsHigh / maxBar) * 100}%` }} />
            </span>
            <span className="calc__amount">{usd(hbsLow)} – {usd(hbsHigh)}<small> a year</small></span>
          </div>
        </div>
        <p className="calc__save">
          You keep <strong>{usd(saveLow)} – {usd(saveHigh)}</strong> a year
        </p>
        <p className="calc__fine">
          An estimate based on HBS clients paying 50–60% less than hiring in-house. Your free audit gives you a real quote.
        </p>
        <Link href={cta.audit.href} className="btn btn--primary">Get my free audit</Link>
      </div>
    </div>
  );
}
