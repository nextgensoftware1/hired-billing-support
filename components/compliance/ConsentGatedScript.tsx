"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CHANGE_EVENT, hasConsent } from "@/lib/cookie-consent";

/**
 * Loads a third-party script ONLY after the visitor allows that category.
 * Move your existing analytics / ad tags inside this component.
 *
 *   // Ahrefs analytics (replace data-key with yours)
 *   <ConsentGatedScript category="analytics" src="https://analytics.ahrefs.com/analytics.js"
 *                       attrs={{ "data-key": "YOUR_AHREFS_KEY" }} />
 *
 *   // Google Ads / Meta / LinkedIn tags
 *   <ConsentGatedScript category="advertising" src="https://www.googletagmanager.com/gtag/js?id=AW-XXXX" />
 */
export default function ConsentGatedScript({
  category,
  src,
  id,
  attrs,
}: {
  category: "analytics" | "advertising";
  src: string;
  id?: string;
  attrs?: Record<string, string>;
}) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const check = () => setAllowed(hasConsent(category));
    check();
    window.addEventListener(CHANGE_EVENT, check);
    return () => window.removeEventListener(CHANGE_EVENT, check);
  }, [category]);

  if (!allowed) return null;
  return <Script id={id ?? src} src={src} strategy="afterInteractive" {...attrs} />;
}
