# Security setup

Full report: "HBS website security audit (Dec 2026)" doc.

## What's in the code
- `lib/security/headers.ts`: CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy,
  Permissions-Policy, Cross-Origin-Opener-Policy, Cross-Origin-Resource-Policy, X-DNS-Prefetch-Control.
  `ALLOW` holds third-party sources (Google Maps and YouTube frames are already in; the existing consent-gated Ahrefs analytics host is allowed).
- `next.config.ts`: applies the headers to every page, no-cache + noindex on /api, removes X-Powered-By.
- `lib/security/request.ts`: form endpoints accept same-site JSON up to 16 KB only.
- `lib/security/jsonld.ts`: escapes structured data so text can't break out of the script tag.

## Rollout
1. Add your analytics / chat / pixel domains to `ALLOW`.
2. Build and deploy with `CSP_MODE=report-only` (read at build time).
3. Open every page with the console open; fix any "Content Security Policy" warning.
4. Rebuild with `CSP_MODE=enforce`.

## Verify
    curl -sI https://hiredbillingsupport.com/ | grep -iE "content-security|strict-transport|x-frame|x-content|referrer|permissions|cross-origin|x-powered"
    curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Origin: https://evil.example" -H "Content-Type: application/json" -d '{}' https://hiredbillingsupport.com/api/hire   # expect 403

## Also
- robots.txt: remove `Disallow: /_next/` (blocks Google from CSS/JS).
- security.txt: use https://hiredbillingsupport.com (no www) in Canonical and Policy.
- Add "; preload" to HSTS only after every subdomain serves HTTPS.
- Re-run `npm audit` monthly.
