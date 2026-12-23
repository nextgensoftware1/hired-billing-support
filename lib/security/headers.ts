/**
 * Security headers for every page (used in next.config.ts).
 *
 * Rollout: start with CSP_MODE=report-only, open every page with the browser console
 * open, add any blocked third-party source to ALLOW below, then switch to
 * CSP_MODE=enforce. Every other header here is safe to enforce on day one.
 */

const isDev = process.env.NODE_ENV !== "production";

/**
 * Third-party sources the site may load. Add only what the site really uses.
 * Google Maps (Contact page) is included because the live Contact page embeds a map.
 */
const ALLOW = {
  script: ["https://analytics.ahrefs.com"], // Existing consent-gated Ahrefs analytics
  connect: ["https://analytics.ahrefs.com"], // Existing consent-gated Ahrefs analytics
  frame: ["https://www.google.com", "https://maps.google.com", "https://www.youtube-nocookie.com"],
  img: [] as string[], // e.g. "https://www.googletagmanager.com"
};

export function contentSecurityPolicy() {
  const d = {
    "default-src": ["'self'"],
    // Next.js adds small inline scripts to every page; 'unsafe-inline' allows them.
    // For a stricter policy use nonces (see SECURITY.md, "Nonce-based CSP").
    "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : []), ...ALLOW.script],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...ALLOW.img],
    "font-src": ["'self'", "data:"],
    "media-src": ["'self'"],
    "connect-src": ["'self'", ...(isDev ? ["ws:"] : []), ...ALLOW.connect],
    "frame-src": ALLOW.frame,
    "frame-ancestors": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'", "blob:"],
  };
  const parts = Object.entries(d).map(([k, v]) => `${k} ${v.join(" ")}`);
  if (!isDev) parts.push("upgrade-insecure-requests");
  return parts.join("; ");
}

export function securityHeaders() {
  const cspHeader = process.env.CSP_MODE === "enforce" ? "Content-Security-Policy" : "Content-Security-Policy-Report-Only";
  return [
    { key: cspHeader, value: contentSecurityPolicy() },
    // HTTPS only, for 2 years, including subdomains. Add "; preload" only after
    // confirming every subdomain serves HTTPS, then submit at hstspreload.org.
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Cross-Origin-Resource-Policy", value: "same-site" },
    { key: "X-DNS-Prefetch-Control", value: "on" },
  ];
}

/** Extra headers for form endpoints: never cached, never indexed */
export const apiHeaders = [
  { key: "Cache-Control", value: "no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];
