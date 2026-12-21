"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Shared pieces for the hero "instruments": the small working tools at the top
 * of every Medical page. Each page has its own instrument; this file only holds
 * the frame and two hooks they share.
 */

/** true when the visitor asked for less motion */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Runs `step` every `ms` while the element is on screen (never with reduced motion) */
export function useTicker(step: () => void, ms: number, enabled = true) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fn = useRef(step);
  fn.current = step;
  useEffect(() => {
    if (!enabled || reduced || !ref.current) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) timer = setInterval(() => fn.current(), ms);
      if (!e.isIntersecting && timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [ms, enabled, reduced]);
  return ref;
}

/** The device-like frame every instrument sits in */
export function Frame({
  title,
  hint,
  note,
  children,
  frameRef,
}: {
  title: string;
  /** one short line telling the visitor what to do */
  hint?: string;
  /** small print under the tool */
  note?: string;
  children: ReactNode;
  frameRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <figure className="ins" ref={frameRef}>
      <div className="ins__bar">
        <span className="ins__lights" aria-hidden="true"><i /><i /><i /></span>
        <figcaption className="ins__title">{title}</figcaption>
      </div>
      {hint && <p className="ins__hint" style={{ margin: "16px 22px 0" }}>{hint}</p>}
      <div className="ins__body">{children}</div>
      {note && <p className="ins__note">{note}</p>}
    </figure>
  );
}

/** A labelled slider with a live value */
export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format = (v: number) => String(v),
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="ins-slider">
      <span className="ins-slider__top">
        <span>{label}</span>
        <output>{format(value)}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </label>
  );
}

/** Two or more mutually exclusive options */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="ins-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className={value === o.value ? "is-on" : ""}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** The big answer line at the bottom of an instrument */
export function Readout({ code, text, tone = "good" }: { code: string; text: string; tone?: "good" | "warn" | "bad" | "plain" }) {
  return (
    <div className={`ins-read ins-read--${tone}`} aria-live="polite">
      <span className="ins-read__code">{code}</span>
      <span className="ins-read__text">{text}</span>
    </div>
  );
}
