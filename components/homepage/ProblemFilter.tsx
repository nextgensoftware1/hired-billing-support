'use client';

import { useState } from 'react';
import { audienceTabs, type Audience } from '@/lib/homepage-problems';

/**
 * Tabs for the problems section: each practice type has its own six problems.
 * Every card stays in the HTML for search engines; the tabs only hide the others on screen.
 */
export default function ProblemFilter({ children }: { children: React.ReactNode }) {
  const [tab, setTab] = useState<Audience>('dental');
  const current = audienceTabs.find((t) => t.key === tab)!;
  return (
    <>
      <div className="tabs" role="group" aria-label="Choose your practice type">
        {audienceTabs.map((t) => (
          <button key={t.key} type="button" aria-pressed={tab === t.key} onClick={() => setTab(t.key)}>{t.label}</button>
        ))}
      </div>
      <p className="tab-intro" aria-live="polite">{current.intro}</p>
      <div className="prob-grid" data-filter={tab}>{children}</div>
    </>
  );
}
