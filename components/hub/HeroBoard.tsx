"use client";

import { useEffect, useState } from "react";

/**
 * The hero's one orchestrated moment: the front desk's sticky note gets
 * ticked off, line by line, by HBS. Respects prefers-reduced-motion
 * (shows the finished list straight away).
 */
const DENTAL_TASKS = [
  { todo: "Verify 14 patients for tomorrow", done: "All 14 verified, notes in the chart", when: "Mon 4:10 pm" },
  { todo: "Call back 3 new patients from lunch", done: "2 booked, 1 left a message", when: "1:05 pm" },
  { todo: "Find out why the crown claim was denied", done: "Missing X-ray. Resent with it attached", when: "2:40 pm" },
  { todo: "Fill Thursday's open hygiene slots", done: "3 of 4 filled from the recall list", when: "3:15 pm" },
  { todo: "Work the 90+ day claims", done: "11 claims called on, 4 resubmitted", when: "4:30 pm" },
];

type Task = { todo: string; done: string; when: string };

export default function HeroBoard({ tasks = DENTAL_TASKS, title = "Front desk, today" }: { tasks?: Task[]; title?: string }) {
  const [ticked, setTicked] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTicked(tasks.length);
      return;
    }
    setTicked(0);
    const timers = tasks.map((_, i) => window.setTimeout(() => setTicked(i + 1), 900 + i * 750));
    return () => timers.forEach(clearTimeout);
  }, [run, tasks.length]);

  const allDone = ticked === tasks.length;

  return (
    <figure className="board" aria-label={`Example: ${title.toLowerCase()}, handled by HBS`}>
      <div className="board__note">
        <p className="board__title">{title}</p>
        <ul className="board__list">
          {tasks.map((t, i) => {
            const done = i < ticked;
            return (
              <li key={t.todo} className={`board__item${done ? " is-done" : ""}`}>
                <span className="board__check" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="20" height="20">
                    <rect x="1.5" y="1.5" width="17" height="17" rx="4" />
                    <path d="M5.5 10.5l3 3 6-7" />
                  </svg>
                </span>
                <span className="board__text">
                  <span className="board__todo">{t.todo}</span>
                  <span className="board__done" aria-hidden={!done}>
                    {t.done} <span className="board__when">{t.when}</span>
                  </span>
                </span>
                <span className="visually-hidden">{done ? `Done: ${t.done}` : "Not done yet"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className={`board__caption${allDone ? " is-shown" : ""}`}>
        <span>Every line handled by your HBS team.</span>
        <button type="button" className="board__replay" onClick={() => setRun((r) => r + 1)}>
          Replay animation
        </button>
      </figcaption>
    </figure>
  );
}
