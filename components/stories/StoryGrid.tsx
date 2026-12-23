"use client";

import Link from "next/link";
import { useState } from "react";
import type { Story } from "@/lib/stories";

const FILTERS = [
  { id: "all", label: "All stories" },
  { id: "dental", label: "Dental" },
  { id: "medical", label: "Medical" },
  { id: "behavioral", label: "Behavioral health" },
] as const;

/** Story cards with a filter. All cards are in the HTML for search engines; the filter only hides. */
export default function StoryGrid({ stories }: { stories: Story[] }) {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  return (
    <>
      <div className="sg__filters" role="group" aria-label="Filter stories">
        {FILTERS.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} className={f === x.id ? "is-on" : ""} onClick={() => setF(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <ul className="sg">
        {stories.map((s, i) => (
          <li key={s.slug} className={`sg__item sg__item--${s.tone}${i === 0 ? " sg__item--wide" : ""}`} hidden={f !== "all" && s.group !== f}>
            <article>
              <div className="sg__top">
                <span className="sg__avatar" aria-hidden="true">{s.initials}</span>
                <div>
                  <p className="sg__practice">{s.practice}</p>
                  <p className="sg__person">{s.person}, {s.credentials} · {s.specialty}</p>
                </div>
              </div>
              <h3 className="sg__head">
                <Link href={`/case-study/${s.slug}`}>{s.headline}</Link>
              </h3>
              <blockquote className="sg__quote">“{s.lead.quote}”</blockquote>
              <div className="sg__ba">
                <p><span>Before</span>{s.before.quote ? `“${s.before.quote}”` : s.before.text}</p>
                <p><span>After</span>{s.after[0]}. {s.after[1]}.</p>
              </div>
              <p className="sg__more" aria-hidden="true">Read the story →</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
