"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ROUTES } from "@/config/company";
import {
  OPEN_EVENT,
  captureAttribution,
  gpcEnabled,
  readConsent,
  writeConsent,
} from "@/lib/cookie-consent";
import styles from "./compliance.module.css";

/**
 * Cookie banner + preferences panel.
 * Mount ONCE in app/layout.tsx:  <CookieBanner />
 * - Shows on first visit until a choice is made.
 * - Honors Global Privacy Control (advertising locked off).
 * - Re-opens from any <PrivacyChoicesButton/>.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [advertising, setAdvertising] = useState(true);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    const g = gpcEnabled();
    setGpc(g);
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setAdvertising(existing.advertising);
      captureAttribution();
    } else {
      setAdvertising(!g);
      setVisible(true);
    }
    const open = () => {
      const p = readConsent();
      if (p) {
        setAnalytics(p.analytics);
        setAdvertising(p.advertising);
      }
      setPanel(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const save = useCallback((a: boolean, ad: boolean) => {
    writeConsent({ analytics: a, advertising: ad });
    captureAttribution();
    setVisible(false);
    setPanel(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-modal="false"
      aria-labelledby="hbs-cookie-title"
    >
      <div className={styles.bannerInner}>
        <p id="hbs-cookie-title" className={styles.bannerTitle}>
          {panel ? "Your Privacy Choices" : "Cookies on this site"}
        </p>

        {!panel ? (
          <p className={styles.bannerText}>
            We use cookies to operate this site, measure traffic and understand which advertising brings
            visitors to us. We do not use cookies to collect patient information. You may accept all cookies,
            reject non-essential cookies, or choose your settings. See our{" "}
            <Link href={ROUTES.cookies}>Cookie Policy</Link>.
          </p>
        ) : (
          <div className={styles.panel}>
            <label className={styles.toggleRow}>
              <input type="checkbox" checked disabled />
              <span>
                <strong>Strictly necessary</strong> — required for the site to function. Always on.
              </span>
            </label>
            <label className={styles.toggleRow}>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              <span>
                <strong>Analytics</strong> — aggregate traffic statistics.
              </span>
            </label>
            <label className={styles.toggleRow}>
              <input
                type="checkbox"
                checked={advertising && !gpc}
                disabled={gpc}
                onChange={(e) => setAdvertising(e.target.checked)}
              />
              <span>
                <strong>Advertising / Do Not Sell or Share</strong> — campaign measurement. Uncheck to opt out
                of the sale or sharing of personal information.
                {gpc ? " Your browser's Global Privacy Control signal is on, so this is turned off." : ""}
              </span>
            </label>
          </div>
        )}

        <div className={styles.bannerButtons}>
          {!panel ? (
            <>
              <button type="button" className={styles.btnPrimary} onClick={() => save(true, true)}>
                Accept all
              </button>
              <button type="button" className={styles.btnSecondary} onClick={() => save(false, false)}>
                Reject non-essential
              </button>
              <button type="button" className={styles.btnLink} onClick={() => setPanel(true)}>
                Manage preferences
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => save(analytics, advertising)}
              >
                Save choices
              </button>
              <button type="button" className={styles.btnSecondary} onClick={() => save(false, false)}>
                Reject non-essential
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
