"use client";

/**
 * Cookie preference storage + Global Privacy Control (GPC) handling.
 * Browser-only helpers. Import from client components.
 */

export type ConsentPrefs = {
  analytics: boolean;
  advertising: boolean;
  /** ISO timestamp of the choice */
  ts: string;
  /** true if the choice was forced by a GPC signal */
  gpc?: boolean;
};

const COOKIE = "hbs_consent";
const MAX_AGE = 60 * 60 * 24 * 365; // 12 months
export const OPEN_EVENT = "hbs:open-privacy-choices";
export const CHANGE_EVENT = "hbs:consent-changed";

export function gpcEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function readConsent(): ConsentPrefs | null {
  if (typeof document === "undefined") return null;
  try {
    const raw = document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${COOKIE}=`))
      ?.split("=")[1];
    if (!raw) return null;
    const prefs = JSON.parse(decodeURIComponent(raw)) as ConsentPrefs;
    // GPC always wins for advertising ("sale/sharing").
    if (gpcEnabled()) prefs.advertising = false;
    return prefs;
  } catch {
    return null;
  }
}

export function writeConsent(p: Omit<ConsentPrefs, "ts">) {
  const prefs: ConsentPrefs = {
    ...p,
    advertising: gpcEnabled() ? false : p.advertising,
    gpc: gpcEnabled() || undefined,
    ts: new Date().toISOString(),
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(prefs))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  if (!prefs.advertising) clearAttributionCookie();
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: prefs }));
  return prefs;
}

/** Use before firing analytics/ad scripts. Returns false until the visitor has chosen. */
export function hasConsent(category: "analytics" | "advertising"): boolean {
  const p = readConsent();
  return !!p && p[category] === true;
}

export function openPrivacyChoices() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/* ------------------------------------------------------------------ */
/* hbs_attribution — REPLACE your existing attribution-cookie code with */
/* captureAttribution(). It only writes the cookie with ad consent.     */
/* ------------------------------------------------------------------ */
const ATTR = "hbs_attribution";
const ATTR_MAX_AGE = 60 * 60 * 24 * 90; // 90 days
const ATTR_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "li_fat_id", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

export function captureAttribution() {
  if (!hasConsent("advertising")) return;
  const params = new URLSearchParams(location.search);
  const data: Record<string, string> = {};
  ATTR_KEYS.forEach((k) => {
    const v = params.get(k);
    if (v) data[k] = v.slice(0, 200);
  });
  if (!Object.keys(data).length) return;
  data.landing_page = `${location.pathname}${location.search}`;
  data.referrer = document.referrer.slice(0, 300);
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${ATTR}=${encodeURIComponent(JSON.stringify(data))}; Max-Age=${ATTR_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function clearAttributionCookie() {
  document.cookie = `${ATTR}=; Max-Age=0; Path=/`;
}
