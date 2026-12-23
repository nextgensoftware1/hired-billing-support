'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { introColumns, introErrors, introWords } from '@/lib/content';
import CtaNote from '@/components/compliance/CtaNote';
import Icon from './Icon';

/** Seconds the question waits before opening the site on its own. */
const WAIT_SECONDS = 7;
/** Delay before the question appears over the broken page (ms). */
const ASK_DELAY = 1800;
/** How long the "arranged" board stays before the site opens (ms). */
const ARRANGE_MS = 3000;
/** Optional: send idle visitors to another URL instead of revealing the site. */
const IDLE_REDIRECT_URL = '';

type Phase = 'broken' | 'ask' | 'fixing' | 'done';
const PER_COLUMN = 6;

// Persists across Next.js client-side route changes, but resets on a full document load.
let introStartedInThisDocument = false;

export default function Intro() {
  // Start hidden for SSR and hydration. The effect below decides whether this
  // document load should play the intro, preventing a one-frame overlay flash
  // when the homepage is reached through client-side navigation.
  const [phase, setPhase] = useState<Phase>('done');
  const [ready, setReady] = useState(false);
  const [left, setLeft] = useState(WAIT_SECONDS);
  const [narrow, setNarrow] = useState(false);
  const [runId, setRunId] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const started = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };

  const openSite = useCallback(() => {
    clear();
    setPhase('done');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('hbs-intro-seen', '1'); } catch {}
  }, []);

  const fix = useCallback((after: () => void = openSite) => {
    clear();
    setNarrow(window.innerWidth < 760);
    setPhase('fixing');
    later(after, ARRANGE_MS);
  }, [openSite]);

  const start = useCallback(() => {
    introStartedInThisDocument = true;
    clear();
    document.documentElement.removeAttribute('data-intro');
    document.body.style.overflow = 'hidden';
    try { window.scrollTo(0, 0); } catch {}
    setLeft(WAIT_SECONDS);
    setPhase('broken');
    setRunId((n) => n + 1);
    later(() => setPhase('ask'), ASK_DELAY);
  }, []);

  // Countdown while the question is showing; when it runs out, open the site.
  useEffect(() => {
    if (phase !== 'ask') return;
    if (left <= 0) {
      if (IDLE_REDIRECT_URL) window.location.href = IDLE_REDIRECT_URL;
      else fix();
      return;
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, left, fix]);

  // Play on a fresh document load or explicit replay, not on SPA returns to '/'.
  // Module state survives client-side navigation and resets on a real browser reload.
  useEffect(() => {
    const onReplay = () => { started.current = true; start(); };
    window.addEventListener('hbs:replay-intro', onReplay);

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const initialDocumentPath = navigation ? new URL(navigation.name).pathname : window.location.pathname;
    const isInitialHomepageLoad = initialDocumentPath === window.location.pathname;

    if (
      document.documentElement.getAttribute('data-intro') === 'skip' ||
      introStartedInThisDocument ||
      !isInitialHomepageLoad
    ) {
      setPhase('done');
      setReady(true);
      document.body.style.overflow = '';
      return () => window.removeEventListener('hbs:replay-intro', onReplay);
    }
    let inView = !('IntersectionObserver' in window);
    const tryStart = () => {
      if (!started.current && inView && document.visibilityState === 'visible') {
        started.current = true;
        setReady(true);
        start();
      }
    };
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => { inView = es.some((e) => e.isIntersecting); tryStart(); })
      : null;
    if (io && rootRef.current) io.observe(rootRef.current);
    const onVis = () => {
      if (document.visibilityState === 'hidden') {
        setPhase((p) => { if (p !== 'done') { clear(); started.current = false; return 'broken'; } return p; });
      }
      tryStart();
    };
    document.addEventListener('visibilitychange', onVis);
    tryStart();
    return () => { io?.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('hbs:replay-intro', onReplay); clear(); };
  }, [start]);

  const fixing = phase === 'fixing';

  return (
    <>
    {phase === 'done' && ready && (
      <button type="button" className="replay-float" onClick={start} aria-label="Replay the intro">
        <Icon name="cycle" size={16} stroke={2.2} /> Replay intro
      </button>
    )}
    <div ref={rootRef} className={`intro ${fixing ? 'is-fixing' : ''} ${phase === 'done' ? 'is-gone' : ''}`} aria-hidden={phase === 'done'}>
      <div className="intro-junk" style={{ left: '3%', top: '3.5%', transform: 'rotate(-5deg)' }}>
        <span className="intro-logo">H&nbsp;B&nbsp;&nbsp;&nbsp;S<span>_</span></span>
      </div>
      <div className="intro-junk intro-navmess" style={{ right: '4%', top: '4%' }}>
        <span>Medi cal</span><span style={{ transform: 'translateY(14px)' }}>Dent al</span>
        <span style={{ textDecoration: 'line-through' }}>Solutions</span>
        <span style={{ transform: 'translateY(-8px) rotate(-12deg)' }}>Contact</span>
      </div>

      {introErrors.map(([label, l, t, r]) => (
        <div key={label} className="intro-err" style={{ left: `${l}%`, top: `${t}%`, transform: `rotate(${r}deg)` }}>{label}</div>
      ))}

      {introColumns.map((c, i) => (
        <div key={c} className="intro-col" style={{ left: `${5 + i * 24}%` }}>{c}</div>
      ))}

      {introWords.map(([label, l, t, r, size, kind, col], i) => {
        const row = i - col * PER_COLUMN;
        const style: React.CSSProperties = fixing
          ? narrow
            ? { left: `${3 + (i % 2) * 49}%`, top: `${9 + Math.floor(i / 2) * 6.6}%`, fontSize: 11, padding: '8px 12px', transitionDelay: `${i * 40}ms` }
            : { left: `${5 + col * 24}%`, top: `${24 + row * 8.6}%`, fontSize: 15, transitionDelay: `${i * 40}ms` }
          : { left: `${l}%`, top: `${t}%`, transform: `rotate(${r}deg)`, fontSize: `clamp(${Math.round(size * 0.68)}px, ${(size / 14.4).toFixed(2)}vw, ${size}px)`, animationDelay: `-${(i * 0.37).toFixed(2)}s` };
        return <div key={`${runId}-${label}`} className={`intro-word ${fixing ? '' : `jit ${kind}`}`} style={style}>{label}</div>;
      })}

      <div className={`intro-ask ${phase === 'ask' ? 'on' : ''}`} role="dialog" aria-modal="true" aria-labelledby="intro-q">
        <div className="intro-card">
          <span className="intro-tag"><i />Denied · Delayed · Disorganised</span>
          <h2 id="intro-q">Is your workflow <em>broken</em> too?</h2>
          <p>Denied claims, aging AR, missed pre-auths, empty schedules. We put every piece back where it belongs.</p>
          <ul className="intro-who"><li>Dental practices</li><li>Medical practices</li><li>Growing practices</li></ul>
          <a className="btn btn-signal btn-lg" href="/free-audit">Get workflow fixed <Icon name="arrow" size={18} stroke={2.2} /></a>
          <CtaNote kind="fixWorkflow" className="intro-note" />
          <div
            className="intro-bar"
            role="progressbar"
            aria-label="Time remaining before the site opens"
            aria-valuemin={0}
            aria-valuemax={WAIT_SECONDS}
            aria-valuenow={left}
          >
            <i
              style={{
                animationDuration: `${WAIT_SECONDS}s`,
                animationPlayState: phase === 'ask' ? 'running' : 'paused',
              }}
            />
          </div>
        </div>
      </div>

      <div className="intro-done"><span><Icon name="check" size={18} stroke={3} />Workflow arranged. Taking you to the next step…</span></div>
      {!fixing && <button className="intro-skip" onClick={openSite}>Skip intro</button>}
    </div>
    </>
  );
}

/** Plays the intro again on the homepage; elsewhere, links to the homepage with the intro. */
export function ReplayIntro({ className = '' }: { className?: string }) {
  const path = usePathname();
  if (path !== '/') return <a className={className} href="/?intro">Replay intro</a>;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('hbs:replay-intro'))}>
      Replay intro
    </button>
  );
}
