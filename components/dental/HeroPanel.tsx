"use client";

import { useEffect, useState } from "react";
import type { HeroPanel as Panel } from "@/lib/dental/extras";

/**
 * The animated panel in each sub-page hero. Rows fill in one by one (or bars
 * move from "before" to "after"). All content is in the server HTML; the
 * animation only reveals it. Respects prefers-reduced-motion.
 */
export default function HeroPanel({ panel }: { panel: Panel }) {
  const count = panel.kind === "list" ? panel.rows.length : 1;
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(count);
      return;
    }
    setShown(0);
    const t = Array.from({ length: count }, (_, i) => window.setTimeout(() => setShown(i + 1), 700 + i * 650));
    return () => t.forEach(clearTimeout);
  }, [run, count]);

  const done = shown >= count;

  return (
    <figure className="hpanel">
      <div className="hpanel__card">
        <p className="hpanel__title">{panel.title}</p>
        {panel.kind === "list" ? (
          <dl className="hpanel__rows">
            {panel.rows.map((r, i) => (
              <div key={r.label} className={`hpanel__row${i < shown ? " is-in" : ""}`}>
                <dt>{r.label}</dt>
                <dd className={`tone-${r.tone ?? "plain"}`}>{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className={`hpanel__bars${done ? " is-after" : ""}`}>
            {panel.bars.map((b) => (
              <div key={b.label} className="hpanel__bar">
                <span className="hpanel__barlabel">{b.label}</span>
                <span className="hpanel__track">
                  <span className="hpanel__fill" style={{ ["--before" as string]: `${b.before}%`, ["--after" as string]: `${b.after}%` }} />
                </span>
                <span className="hpanel__pct">
                  <span className="when-before">{b.before}%</span>
                  <span className="when-after">{b.after}%</span>
                </span>
              </div>
            ))}
            <p className="hpanel__legend">{done ? "After six months with HBS" : "Before"}</p>
          </div>
        )}
      </div>
      <figcaption className="hpanel__caption">
        <span>{panel.caption}</span>
        <button type="button" className="board__replay" onClick={() => setRun((r) => r + 1)}>Watch again</button>
      </figcaption>
    </figure>
  );
}
