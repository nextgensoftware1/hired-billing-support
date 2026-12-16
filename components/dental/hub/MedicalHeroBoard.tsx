"use client";
import { useEffect, useState } from "react";

type Task = { todo: string; done: string; when: string };
export default function MedicalHeroBoard({ tasks, title }: { tasks: Task[]; title: string }) {
  const [ticked, setTicked] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTicked(tasks.length);
      return;
    }
    setTicked(0);
    const timers = tasks.map((_, i) => window.setTimeout(() => setTicked(i + 1), 700 + i * 650));
    return () => timers.forEach(clearTimeout);
  }, [tasks]);
  return (
    <figure className="board" aria-label="Example medical practice worklist handled by HBS">
      <div className="board__note">
        <p className="board__title">{title}</p>
        <ul className="board__list">
          {tasks.map((task, i) => {
            const done = i < ticked;
            return <li key={task.todo} className={`board__item${done ? " is-done" : ""}`}>
              <span className="board__check" aria-hidden="true">✓</span>
              <span className="board__text"><span className="board__todo">{task.todo}</span><span className="board__done">{task.done}</span></span>
              <small>{task.when}</small>
            </li>;
          })}
        </ul>
        <button type="button" className="board__again" onClick={() => setTicked(0)}>Replay worklist</button>
      </div>
    </figure>
  );
}
