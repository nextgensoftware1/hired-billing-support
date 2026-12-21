"use client";

import { useRef, useState } from "react";
import type { DayRow } from "@/lib/dental/types";

/**
 * "A normal day": pick a time, see the moment without HBS and with HBS.
 * Keyboard: arrow keys move between times (WAI-ARIA tabs pattern).
 * All panels are in the HTML, so search engines read every row.
 */
export default function DayTabs({ rows, heading }: { rows: DayRow[]; heading: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = rows.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="daytabs">
      <h2 className="daytabs__heading">{heading}</h2>
      <div className="daytabs__clock" role="tablist" aria-label="Times of day">
        {rows.map((r, i) => (
          <button
            key={r.when}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`day-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`day-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="daytabs__tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {r.when}
          </button>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={r.when}
          role="tabpanel"
          id={`day-panel-${i}`}
          aria-labelledby={`day-tab-${i}`}
          hidden={active !== i}
          className="daytabs__panel"
        >
          <div className="daytabs__side daytabs__side--now">
            <p className="daytabs__who">Without HBS</p>
            <p className="daytabs__text">{r.now}</p>
          </div>
          <div className="daytabs__side daytabs__side--fix">
            <p className="daytabs__who">With HBS</p>
            <p className="daytabs__text">{r.withHbs}</p>
          </div>
        </div>
      ))}
      <p className="daytabs__hint">
        {active < rows.length - 1 ? (
          <button type="button" className="daytabs__next" onClick={() => setActive(active + 1)}>
            Continue to {rows[active + 1].when}
          </button>
        ) : (
          <button type="button" className="daytabs__next" onClick={() => setActive(0)}>
            Back to the start of the day
          </button>
        )}
      </p>
    </div>
  );
}
