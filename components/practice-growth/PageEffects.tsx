'use client';

import { useEffect } from 'react';
import { track } from '@/lib/practice-growth/analytics';

/**
 * One small client island for page-wide behaviour, so the sections themselves stay server components:
 *  - scroll reveals (.reveal), the steps progress line and the network animation
 *  - sticky mobile CTA (hidden over the hero and the form)
 *  - click tracking for [data-track] links (no personal data)
 */
export default function PageEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.pg');
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('js-ready');

    // Reveals
    const observers: IntersectionObserver[] = [];
    const onView = (els: Element[], cls: string) => {
      if (reduce || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add(cls)); return; }
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add(cls); io.unobserve(en.target); }
      }), { rootMargin: '0px 0px -10% 0px' });
      els.forEach((el) => io.observe(el));
      observers.push(io);
    };
    onView(Array.from(root.querySelectorAll('.reveal')), 'is-in');
    onView(Array.from(root.querySelectorAll('#steps')), 'is-in');
    onView(Array.from(root.querySelectorAll('#net')), 'is-live');

    // Sticky CTA
    const sticky = root.querySelector<HTMLElement>('#sticky-cta');
    const hero = root.querySelector<HTMLElement>('.hero');
    const form = root.querySelector<HTMLElement>('#consultation');
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!sticky || !hero || !form) return;
      const f = form.getBoundingClientRect();
      const show = hero.getBoundingClientRect().bottom < 0 && !(f.top < window.innerHeight && f.bottom > 0);
      if (show === sticky.classList.contains('is-visible')) return;
      sticky.classList.toggle('is-visible', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      sticky.querySelectorAll('a').forEach((a) => (a.tabIndex = show ? 0 : -1));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Click tracking
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
      if (!el) return;
      const t = el.dataset.track;
      const loc = el.closest('.sticky-cta') ? 'sticky' : el.closest('footer') ? 'footer' : 'body';
      if (t === 'cta_click') track('hbs_cta_click', { cta_location: el.dataset.trackLocation ?? 'unknown' });
      else if (t === 'phone_click') track('hbs_phone_click', { link_location: loc });
      else if (t === 'email_click') track('hbs_email_click', { link_location: loc });
    };
    document.addEventListener('click', onClick);

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
