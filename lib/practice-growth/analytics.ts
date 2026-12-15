/**
 * Privacy-safe analytics: pushes event names and non-identifying context to window.dataLayer
 * (Google Tag Manager / GA4). Never pass names, emails, phone numbers, free text or anything
 * that could be patient information.
 */
type Primitive = string | number | boolean;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Record<string, Primitive> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
