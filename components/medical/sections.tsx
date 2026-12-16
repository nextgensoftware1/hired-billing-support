"use client";

import { useId, useState } from "react";
import type { DayRow, Item, Stat } from "@/lib/types";
import type { AiRow } from "@/lib/extras";

/**
 * Body sections for the Medical pages. Two ways to show the day-to-day problems
 * (a timeline with a Without/With switch, or a chat between the practice and HBS),
 * plus the numbers band, the AI-and-people lanes and the "what we handle" list.
 */

/* ---------- Day to day: timeline with one switch ---------- */
export function FlipDay({ kicker, heading, rows }: { kicker: string; heading: string; rows: DayRow[] }) {
  const [withHbs, setWithHbs] = useState(false);
  const id = useId();
  return (
    <section className={`mx-flip${withHbs ? " is-with" : ""}`} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="mx-flip__head">
          <div>
            <p className="mx-kicker">{kicker}</p>
            <h2 id={`${id}-h`}>{heading}</h2>
          </div>
          <button type="button" role="switch" aria-checked={withHbs} className="mx-switch" onClick={() => setWithHbs((v) => !v)}>
            <span className={!withHbs ? "is-on" : ""}>Without HBS</span>
            <span className="mx-switch__track" aria-hidden="true"><i /></span>
            <span className={withHbs ? "is-on" : ""}>With HBS</span>
          </button>
        </div>
        <ol className="mx-flip__list">
          {rows.map((r) => (
            <li key={r.when}>
              <span className="mx-flip__when">{r.when}</span>
              <span className="mx-flip__text" aria-live="polite">
                <span className="mx-flip__now" hidden={withHbs}>{r.now}</span>
                <span className="mx-flip__fix" hidden={!withHbs}>{r.withHbs}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Day to day: a chat thread ---------- */
export function ChatDay({ kicker, heading, rows }: { kicker: string; heading: string; rows: DayRow[] }) {
  const id = useId();
  return (
    <section className="mx-chat" aria-labelledby={`${id}-h`}>
      <div className="wrap mx-chat__grid">
        <div className="mx-chat__intro">
          <p className="mx-kicker">{kicker}</p>
          <h2 id={`${id}-h`}>{heading}</h2>
        </div>
        <ol className="mx-chat__thread">
          {rows.map((r) => (
            <li key={r.when}>
              <p className="mx-chat__time">{r.when}</p>
              <p className="mx-bubble mx-bubble--them"><span className="sr-only">The problem: </span>{r.now}</p>
              <p className="mx-bubble mx-bubble--us"><span className="mx-bubble__who" aria-hidden="true">HBS</span><span className="sr-only">With HBS: </span>{r.withHbs}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Numbers ---------- */
export function NumbersBand({ heading, items, note }: { heading: string; items: Stat[]; note: string }) {
  const id = useId();
  return (
    <section className="mx-nums" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 id={`${id}-h`} className="mx-nums__h">{heading}</h2>
        <dl className="mx-nums__row">
          {items.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mx-nums__note">{note}</p>
      </div>
    </section>
  );
}

/* ---------- AI with people ---------- */
export function AiLanes({ heading, intro, rows }: { heading: string; intro?: string; rows: AiRow[] }) {
  const id = useId();
  return (
    <section className="mx-lanes" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="mx-lanes__head">
          <h2 id={`${id}-h`}>{heading}</h2>
          {intro && <p>{intro}</p>}
        </div>
        {rows.map((r) => (
          <div key={r.task} className="mx-lanes__row">
            <h3>{r.task}</h3>
            <div className="mx-lanes__pair">
              <p className="mx-lane mx-lane--ai"><span className="mx-lane__who">AI, first pass</span>{r.ai}</p>
              <span className="mx-lanes__arrow" aria-hidden="true" />
              <p className="mx-lane mx-lane--human"><span className="mx-lane__who">Your HBS person</span>{r.human}</p>
            </div>
          </div>
        ))}
        <p className="mx-lanes__privacy">Patient data stays in HIPAA-compliant systems under a signed BAA. AI tools never train on your patients&apos; information.</p>
      </div>
    </section>
  );
}

/* ---------- What we handle ---------- */
export function Handles({ kicker, heading, items }: { kicker: string; heading: string; items: Item[] }) {
  const id = useId();
  return (
    <section className="mx-handles" aria-labelledby={`${id}-h`}>
      <div className="wrap mx-handles__grid">
        <div className="mx-handles__intro">
          <p className="mx-kicker">{kicker}</p>
          <h2 id={`${id}-h`}>{heading}</h2>
        </div>
        <ul className="mx-handles__list">
          {items.map((it) => (
            <li key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
