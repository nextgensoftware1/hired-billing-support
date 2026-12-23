"use client";

import { useEffect, useState } from "react";

/**
 * Fix: "Skip intro" did nothing.
 * The intro shows once per visit, closes by itself after 2.5 s, closes at once on
 * "Skip intro" or Esc, and never shows to visitors who turn motion off.
 *
 * Usage (home page): wrap nothing, just render it once near the top:
 *   <SiteIntro />
 */
export default function SiteIntro({ text = "Workflow arranged. Opening your site…" }: { text?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("hbs-intro") === "1";
      sessionStorage.setItem("hbs-intro", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 2500);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", esc);
    };
  }, []);

  if (!show) return null;
  return (
    <div className="fx-intro" role="dialog" aria-label="Intro">
      <p>{text}</p>
      <button type="button" onClick={() => setShow(false)} autoFocus>Skip intro</button>
      <style>{`
        .fx-intro { position: fixed; inset: 0; z-index: 9999; display: grid; place-content: center; gap: 18px; text-align: center;
          background: linear-gradient(160deg, #0A1628, #10283A); color: #fff; animation: fxFade .4s ease; }
        .fx-intro p { margin: 0; font-family: var(--serif); font-size: clamp(24px, 3vw, 36px); }
        .fx-intro button { justify-self: center; padding: 10px 18px; border-radius: 99px; border: 1px solid rgba(255,255,255,.4);
          background: transparent; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
        .fx-intro button:focus-visible { outline: 2px solid var(--signal); outline-offset: 3px; }
        @keyframes fxFade { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </div>
  );
}
