# HBS Website Audit Report

**Audit date:** 2026-12-23  
**Scope:** Current workspace source and local Next.js site at `localhost:3000`. This is a technical/content/UX audit, not a penetration test, legal opinion, or review of the production host.

## Executive summary

**Release status: Not ready.** The regex parse error reported in `lib/chat-phi.js` has been fixed and covered by tests. A follow-up sweep returned HTTP 200 for all 54 static page routes, plus `/robots.txt` and `/sitemap.xml`. Chat input validation and likely-PHI blocking are verified locally, the missing lead-email endpoint has been added, and TypeScript checking passes. Provider-backed chat and email delivery still need safe staging verification with configured credentials.

The site has also-unverified performance claims, an intro overlay that still auto-advances, and one service link that does not go to a distinct scheduling page. The forms, real chat-provider delivery, mobile/iPhone behavior, and production configuration still need end-to-end testing.

## Priority findings

### P0 — Chatbot integration and safe-path verification

- **Fixed:** the date pattern and other double-escaped regexes in [`lib/chat-phi.js`](./lib/chat-phi.js) now use valid JavaScript regex escapes. The new `tests/chat-phi.test.mjs` covers common identifiers and ordinary billing text.
- **Added:** `/api/lead` now validates and rate-limits chatbot leads, sends through the site's configured Resend account, escapes email content, and deduplicates successful submissions. Chat transcripts are not included in lead emails.
- **Verified:** `npm test` passes 14/14; `npm run typecheck` passes. Safe local requests confirmed malformed inputs return 400, a synthetic PHI-pattern message is blocked before provider calls, and the widget displays the warning.
- **Still required:** run a clean production build when the active dev server is stopped, configure provider credentials outside source control, and verify successful AI and email delivery in staging.

### P1 — Verify claims and compliance details before publishing

- **Medical averages are shown without their required period.** [`config/company.ts`](./config/company.ts) leaves `STAT_BASIS.collectionsPeriod` and `STAT_BASIS.arPeriod` empty, but the live [`components/Navigation.tsx`](./components/Navigation.tsx) medical dropdown still displays `+27%` and `47 → 22` without gating them. Remove those figures there or supply and verify the underlying period and records first.
- **Other quantified claims need source records and approval.** Dental/medical pages contain figures such as `$1.2M`, `+30%`, `100%`, and `50–60%`. Confirm each claim, its scope, date range, and permission to use client results; distinguish measured results from operating standards.
- **Company, privacy, and vendor configuration still has TODOs.** [`config/company.ts`](./config/company.ts) flags formation jurisdiction, privacy/security mailboxes, SMS number, staff locations, and vendor/CRM/hosting/ad-platform inventories for confirmation. Verify these values and operational promises before publishing the legal pages.
- **Chat privacy depends on controls that are not a complete PHI filter.** [`lib/chat-phi.js`](./lib/chat-phi.js) checks a limited set of patterns; it cannot reliably catch all patient identifiers or free-text health information. Keep the no-PHI warning, but do not promise that the filter makes PHI safe to submit. Confirm vendor agreements, retention, access controls, and a secure alternative before collecting sensitive information.

### P1 — Fix the intro experience and navigation expectations

- **The intro still auto-advances.** [`components/homepage/Intro.tsx`](./components/homepage/Intro.tsx) waits 1.8 seconds, shows the prompt for 7 seconds, then runs a 3-second transition. The progress bar is visible. This conflicts with the earlier request to remove the intro countdown; decide whether the intro should be user-controlled or remain timed.
- **The intro replays after reload.** It writes `hbs-intro-seen` to session storage but does not read that key when starting, so a reload can replay the overlay.
- **The completion message no longer matches the button action.** “Taking you to the next step…” appears while the “Get workflow fixed” button now reveals the homepage and stays at `/`. If that behavior is intended, change the completion copy and consider renaming the button to describe exploring the site.
- **Intro dialog accessibility needs work.** It declares `aria-modal="true"` but has no evident focus trap, initial focus management, or inert/hidden background content. Test keyboard and screen-reader operation; implement proper modal behavior or remove modal semantics.
- **Scheduling has no distinct destination.** [`lib/fixes/service-links.ts`](./lib/fixes/service-links.ts) sends “Scheduling & Coordination” to `/dental/front-desk-support`. Create a scheduling page or label the link to match its actual destination.
- **Contact map is absent.** The Contact page lists the Nanuet address, but no map is embedded. The Manhattan map issue is gone by omission; add a correctly located map only if one is still wanted.

### P1 — Type checking and form/API validation

- **Resolved:** a declaration now types the JSX chatbot import in [`app/layout.tsx`](./app/layout.tsx); `npm run typecheck` passes.
- **Form submissions were not sent end-to-end.** Contact, Hire, and Practice Growth have API routes, but this audit did not submit real forms or verify delivery through configured mail providers. Test success, validation errors, rate limits, retries, duplicate submissions, and email delivery in a safe staging environment.
- **Provider-backed chat and email are not fully verified.** Pinecone and Groq are now initialized only after request validation, and missing configuration returns 503; Resend lead delivery also reports missing configuration. Configure these values securely in `.env.local` or the deployment environment. Do not submit real patient data during testing.
- **Staging checks remain.** Test normal chat, provider/API errors, PHI rejection, lead capture, duplicate submissions, and email delivery without submitting real patient data.

## Other improvements

### SEO and discoverability

- [`app/sitemap.ts`](./app/sitemap.ts) assigns the current time as `lastModified` to every static and content route. Use actual content update dates so unchanged pages are not repeatedly advertised as newly updated.
- The post-fix route sweep returned 200 for `/sitemap.xml` and `/robots.txt`; recheck after the final production build.
- Sitemap submission to Google Search Console remains an external task; it was not performed.
- The empty `next-size-adjust` meta marker is generated by Next.js font loading, not page SEO metadata. It remains; removing it would require a font-loading redesign and should not be done at the expense of layout stability.
- Social titles/canonicals and the lowercase ROI route plus legacy redirect were addressed in earlier work. Re-run a complete metadata and redirect crawl after the build is healthy.

### Accessibility, responsive layout, and performance

- There has been no full WCAG/axe audit, Lighthouse run, physical iPhone test, or cross-browser test. Run these after the build error is fixed.
- Verify contrast, keyboard access for both mega-menus, visible focus, labels/error announcements on all forms, reduced-motion behavior, and video captions/transcripts on mobile.
- Video players use posters and click-to-play with captions/transcripts; check each video on iOS Safari and confirm no poster or caption asset is missing.
- Several legacy files under `public/assets` still have spaces in their filenames. No broken blog-image path was found in the paths checked, so this is cleanup rather than a confirmed defect; use consistent kebab-case if renaming and update every reference.

### Maintainability and test coverage

- [`app/globals.css`](./app/globals.css) contains repeated `.btn`, `.btn-primary`, and navigation rules. Consolidate them to reduce cascade conflicts; the navbar hover behavior already required a more specific override.
- Alternate [`components/SiteHeader.tsx`](./components/SiteHeader.tsx), [`components/SiteFooter.tsx`](./components/SiteFooter.tsx), and [`components/fixes/SiteIntro.tsx`](./components/fixes/SiteIntro.tsx) remain alongside the implementations used by the root layout. Remove or clearly mark unused variants to avoid future divergence.
- `npm test` passes 10 Practice Growth tests and focused chat/PHI/lead tests, but coverage is still narrow: there are no recorded automated tests for pricing calculations, calculator yearly totals, CTA route targets, cookie preferences, or most form/API behavior.

## Verified during this audit

- The post-fix HTTP sweep returned **200 for all 54 static page routes**, plus `/robots.txt` and `/sitemap.xml`.
- `node scripts/check-placeholders.mjs` passed with no placeholders found.
- `npm test` passed **14/14** tests, including PHI-pattern and chatbot lead tests. Node emitted `MODULE_TYPELESS_PACKAGE_JSON` warnings for test files.
- The blog data is sorted newest-first, and the blog image paths checked exist in `public/assets`.
- The footer privacy-choice event name matches the CookieBanner listener.
- Previously recorded browser checks confirmed the medical pricing toggle, video captions/transcripts, and primary CTA pages. The recent navbar hover and intro-button behavior were also browser-checked.

## Route sweep

The initial 54-route sweep covered:

- **Core:** `/`, `/about`, `/accessibility`, `/blog`, `/case-study`, `/communications-policy`, `/contact`, `/cookie-policy`, `/costroicalculator`, `/free-audit`, `/hipaa-security`, `/hire`, `/practice-growth`, `/pricing`, `/privacy-policy`, `/request-a-call`, `/sms-terms-and-conditions`, `/terms-of-service`, `/videos`.
- **Dental:** `/dental`, `/dental/ar-denial-management`, `/dental/billing`, `/dental/dso`, `/dental/front-desk-support`, `/dental/general-family`, `/dental/insurance-verification`, `/dental/oral-surgery-periodontics`, `/dental/orthodontics`, `/dental/pediatric`, `/dental/ppo-fee-schedule-review`, `/dental/treatment-plan-follow-up`.
- **Medical:** `/medical`, `/medical/ar-denial-management`, `/medical/article-28-facilities`, `/medical/billing-rcm`, `/medical/cardiology`, `/medical/care-coordination`, `/medical/coding-audits`, `/medical/credentialing`, `/medical/endocrinology`, `/medical/fqhc`, `/medical/labs-and-imaging`, `/medical/medical-groups`, `/medical/mips`, `/medical/mso-and-billing-companies`, `/medical/neurology`, `/medical/new-practices`, `/medical/ob-gyn`, `/medical/orthopedics`, `/medical/payers`, `/medical/prior-authorization`, `/medical/psychiatry`, `/medical/small-practices`, `/medical/virtual-medical-assistants`.

Dynamic blog and case-study instances, production hosting, live form delivery, and third-party integrations still need a clean post-fix verification pass. The local chat API additionally needs its provider configuration before it can return a successful response.

## Recommended order

1. Configure chatbot providers in the deployment environment and verify successful AI and email delivery in staging.
2. Run a clean production build when the active dev server is stopped.
3. Gate unverified metrics and confirm every legal/vendor/security fact.
4. Decide the intended intro timing and fix its repeat/accessibility behavior and copy.
5. Give Scheduling a distinct page or correct its label/destination.
6. Submit forms and test chat/cookie flows in staging.
7. Re-run all routes, dynamic content, SEO, mobile/iPhone, accessibility, and performance checks; then submit the sitemap in Search Console.
