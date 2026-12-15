'use client';

import { useRef, useState } from 'react';
import { FAQS, FAQ_CATEGORIES, SITE, type FaqCategory } from '@/lib/practice-growth/practice-growth-content';
import { track } from '@/lib/practice-growth/analytics';

/**
 * All questions and answers are server-rendered in the HTML (good for SEO and AI search);
 * the client only filters and opens/closes them.
 */
export default function Faq() {
  const [cat, setCat] = useState<'all' | FaqCategory>('all');
  const [allOpen, setAllOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const labelOf = (id: FaqCategory) => FAQ_CATEGORIES.find((c) => c.id === id)!.label;

  const choose = (c: 'all' | FaqCategory) => {
    setCat(c);
    track('hbs_faq_filter', { faq_topic: c });
  };

  const toggleAll = () => {
    const next = !allOpen;
    list.current?.querySelectorAll<HTMLDetailsElement>('details:not([hidden])').forEach((d) => (d.open = next));
    setAllOpen(next);
  };

  return (
    <div className="wrap faq-grid">
      <div className="faq-aside">
        <p className="kicker">10 <b>/ FAQ</b></p>
        <h2 id="faq-title">Healthcare referral marketing <em>questions, answered.</em></h2>
        <p>Short, direct answers. Pick a topic to filter.</p>
        <div className="faq-cats" role="group" aria-label="Filter questions by topic">
          <button type="button" aria-pressed={cat === 'all'} onClick={() => choose('all')}>All</button>
          {FAQ_CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => choose(c.id)}>{c.label}</button>
          ))}
        </div>
        <div className="faq-help">
          <strong>Still have a question?</strong>
          <p>Talk to our team about your market and capacity.</p>
          <a href={SITE.salesPhoneHref} data-track="phone_click">{SITE.salesPhone}</a>
        </div>
      </div>
      <div>
        <div className="faq-tools">
          <button type="button" className="linkbtn" onClick={toggleAll} aria-controls="faq-list">{allOpen ? 'Collapse all' : 'Expand all'}</button>
        </div>
        <div className="faq" id="faq-list" ref={list}>
          {FAQS.map((f, i) => (
            <details
              key={f.q} data-cat={f.cat} open={i === 0 ? true : undefined}
              hidden={cat !== 'all' && f.cat !== cat}
              onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track('hbs_faq_open', { faq_index: i + 1 })}
            >
              <summary><span className="cat">{labelOf(f.cat)}</span><h3>{f.q}</h3></summary>
              <div className="a"><p><strong>{f.lead}</strong> {f.body}</p></div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
