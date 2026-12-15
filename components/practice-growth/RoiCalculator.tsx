'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { computeRoi, formatPct, formatSignedUsd, formatUsd, parseField, type FieldRule } from '@/lib/practice-growth/roi';
import { track } from '@/lib/practice-growth/analytics';

type Key = 'n' | 'rev' | 'cost' | 'm' | 'svc' | 'ads';
const RULES: Record<Key, FieldRule> = {
  n: { min: 0, max: 200, int: true },
  rev: { min: 0 },
  cost: { min: 0 },
  m: { min: 1, max: 120, int: true },
  svc: { min: 0 },
  ads: { min: 0 },
};
const DEFAULTS: Record<Key, string> = { n: '5', rev: '3000', cost: '2100', m: '6', svc: '2000', ads: '0' };

/** Counts the headline number up/down; respects reduced motion. */
function useAnimatedNumber(target: number | null) {
  const [shown, setShown] = useState<number | null>(target);
  const from = useRef<number | null>(target);
  useEffect(() => {
    if (target === null || from.current === null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = target;
      setShown(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(a + (target - a) * e);
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = target;
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      from.current = target;
    };
  }, [target]);
  return shown;
}

export default function RoiCalculator() {
  const [values, setValues] = useState(DEFAULTS);
  const [moreOpen, setMoreOpen] = useState(false);
  const tracked = useRef(false);

  const parsed = useMemo(() => {
    const out = {} as Record<Key, number | null>;
    (Object.keys(RULES) as Key[]).forEach((k) => (out[k] = parseField(values[k], RULES[k])));
    return out;
  }, [values]);

  const valid = Object.values(parsed).every((v) => v !== null);
  const r = valid
    ? computeRoi({ R: parsed.rev!, C: parsed.cost!, N: parsed.n!, M: parsed.m!, S: parsed.svc!, A: parsed.ads! })
    : null;
  const gross = useAnimatedNumber(r ? r.gross : null);

  // Open the cost panel if a hidden field is invalid.
  useEffect(() => {
    if (parsed.m === null || parsed.svc === null || parsed.ads === null) setMoreOpen(true);
  }, [parsed.m, parsed.svc, parsed.ads]);

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (!tracked.current) {
      tracked.current = true;
      track('hbs_roi_calculator_used'); // never send input values
    }
  };

  let note = '';
  if (!valid) note = 'Check the highlighted fields.';
  else if (r!.invest === 0) note = 'No service or ad cost entered, so ROI doesn’t apply and break-even is zero.';
  else if (r!.margin <= 0) note = 'Each patient costs as much or more to serve than they bring in, so added volume can’t cover costs. Review pricing or direct costs first.';

  const field = (k: Key, label: React.ReactNode, opts: { prefix?: string; suffix?: string; mode?: 'decimal' | 'numeric'; err: string }) => (
    <div className={`field${parsed[k] === null ? ' is-invalid' : ''}`}>
      <label htmlFor={`r-${k}`}>{label}</label>
      <div className="input-affix">
        {opts.prefix && <span>{opts.prefix}</span>}
        <input
          id={`r-${k}`} name={k} type="text" inputMode={opts.mode ?? 'decimal'} autoComplete="off"
          value={values[k]} onChange={set(k)} aria-invalid={parsed[k] === null} aria-describedby={`r-${k}-err`}
        />
        {opts.suffix && <span>{opts.suffix}</span>}
      </div>
      <div className="err" id={`r-${k}-err`}>{opts.err}</div>
    </div>
  );

  return (
    <form className="calc" id="roi-calculator" noValidate onSubmit={(e) => e.preventDefault()} aria-labelledby="calc-title">
      <div className="calc__head">
        <div>
          <h2 id="calc-title">What are more patients worth to you?</h2>
          <p>Use your own numbers. Nothing you enter leaves your browser.</p>
        </div>
        <span className="badge">Referral only · $0 ads</span>
      </div>

      <div className="calc__body">
        <div className="field">
          <label htmlFor="r-n">Additional active patients or clients</label>
          <div className="slider">
            <input id="r-n" name="n" type="range" min={0} max={40} step={1} value={values.n} onChange={set('n')} />
            <output htmlFor="r-n">{parsed.n ?? '–'}</output>
          </div>
        </div>
        <div className="calc__row">
          {field('rev', 'Revenue per patient / month', { prefix: '$', err: 'Enter 0 or more.' })}
          {field('cost', 'Direct cost per patient / month', { prefix: '$', err: 'Enter 0 or more.' })}
        </div>
        <details className="calc__more" open={moreOpen} onToggle={(e) => setMoreOpen((e.target as HTMLDetailsElement).open)}>
          <summary>
            <b>Adjust retention &amp; costs</b>{' '}
            <span>{r ? `${parsed.m} mo · ${formatUsd(r.invest)}/mo` : 'check values'}</span>
          </summary>
          <div className="calc__row">
            {field('m', 'Avg. patient retention', { suffix: 'months', mode: 'numeric', err: 'Whole number, 1–120.' })}
            {field('svc', 'Monthly service investment', { prefix: '$', err: 'Enter 0 or more.' })}
            {field('ads', <>Monthly ad budget <small>(0 = referral only)</small></>, { prefix: '$', err: 'Enter 0 or more.' })}
          </div>
        </details>
      </div>

      <div className="calc__res" aria-live="polite">
        <div className={`big${r && r.gross < 0 ? ' is-neg' : ''}`}>
          <output>{gross === null ? '–' : formatSignedUsd(gross)}</output>
          <span>added gross contribution / month</span>
        </div>
        <p className="big-sub">from <strong>{r ? formatUsd(r.revenue) : '–'}</strong> in additional monthly revenue</p>
        <div className="kpis">
          <div className={`kpi${r && r.net < 0 ? ' is-neg' : ''}`}><span>After costs / month</span><output>{r ? formatUsd(r.net) : '–'}</output></div>
          <div className={`kpi${r && r.total < 0 ? ' is-neg' : ''}`}><span>Total over <span>{parsed.m ?? '–'}</span> months</span><output>{r ? formatUsd(r.total) : '–'}</output></div>
          <div className={`kpi${r && r.roi !== null && r.roi < 0 ? ' is-neg' : ''}`}><span>Estimated ROI</span><output>{r ? (r.roi === null ? 'N/A' : formatPct(r.roi)) : '–'}</output></div>
          <div className="kpi"><span>Break-even patients</span><output>{r ? (r.breakEven === null ? 'Not reachable' : String(r.breakEven)) : '–'}</output></div>
        </div>
        <p className="calc__msg" role="status">{note}</p>
        <div className="calc__note">
          Illustrative estimate from your inputs only, not a forecast or promise of results. Actual outcomes vary.{' '}
          <details>
            <summary>How it&apos;s calculated</summary>{' '}
            <code>Revenue = R×N · Gross = (R−C)×N · Net = Gross − (S+A) · Total = Net×M · ROI = Net÷(S+A) · Break-even = ⌈(S+A)÷(R−C)⌉</code>.
            {' '}Assumes patients stay active and costs run for the full period.
          </details>
        </div>
        <div className="calc__cta">
          <p>Want a plan to reach these numbers?</p>
          <a className="btn btn--signal" href="#consultation" data-track="cta_click" data-track-location="calculator">Get my growth plan</a>
        </div>
      </div>
    </form>
  );
}
