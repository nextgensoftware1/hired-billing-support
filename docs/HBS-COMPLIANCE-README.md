# HBS Compliance Package for Next.js (App Router)

Drop-in legal pages, consent capture, and cookie controls for **hiredbillingsupport.com**.
Built and test-compiled on Next.js 16 (App Router, TypeScript). There are **no new npm dependencies**.

> **Before publishing:** have HBS's attorney approve the final wording, and fill in every `TODO` in
> `config/company.ts`. 10DLC reviewers reject sites that still show placeholder text.

---

## 1. What's inside

| Path | What it is |
| --- | --- |
| `config/company.ts` | **Edit this first.** Legal name, address, phones, emails, vendors, staff locations, dates. Every page reads from it. |
| `app/terms-of-service/page.tsx` | Terms of Service |
| `app/privacy-policy/page.tsx` | Privacy Policy (replaces the current one). Includes the 10DLC mobile non-sharing clause. |
| `app/sms-terms-and-conditions/page.tsx` | SMS Terms & Conditions (based on RingCentral's draft, with the missing pieces added) |
| `app/communications-policy/page.tsx` | Every outreach channel: calls, AI or prerecorded voice, voicemail, SMS, email, chat, LinkedIn, WhatsApp, mail, fax |
| `app/cookie-policy/page.tsx` | Cookie Policy |
| `app/hipaa-security/page.tsx` | HIPAA & Security trust page (BAA, safeguards, offshore staffing) |
| `app/accessibility/page.tsx` | Accessibility statement |
| `app/api/contact/route.ts` | Form endpoint. Validates input, builds a **consent record**, and emails it via Resend and/or posts it to a webhook. |
| `components/compliance/ConsentContactForm.tsx` | New "Get in Touch" form with SMS, call and email checkboxes (unchecked and optional) and a PHI blocker |
| `components/compliance/CookieBanner.tsx` | Cookie banner and "Your Privacy Choices" panel, with GPC support |
| `components/compliance/ConsentGatedScript.tsx` | Loads Ahrefs or ad tags only after the visitor consents |
| `components/compliance/LegalFooter.tsx` | Trust & Compliance footer column and legal bottom line |
| `components/compliance/TrustBadges.tsx` | Replaces the "HIPAA Compliant" and "SOC 2 Aligned" badges |
| `components/compliance/CtaNote.tsx` | Small print under each CTA button |
| `components/compliance/Asterisk.tsx` | `*` footnotes for claims that could be used against HBS |
| `components/compliance/ChatDisclaimer.tsx` | AI and no-PHI notice for the chat widget, plus PHI patterns for the chat backend |
| `lib/consent-text.ts` | Exact checkbox wording, versioned. Bump `CONSENT_VERSION` whenever the wording changes. |
| `lib/cookie-consent.ts` | Consent cookie, GPC, and `captureAttribution()` (replaces the current `hbs_attribution` code) |
| `public/.well-known/security.txt` | Security contact file |
| `scripts/check-placeholders.mjs` | Fails if any `[placeholder]` text is left |
| `env.example` | Environment variables for the form endpoint |

---

## 2. Install (about an hour)

1. **Copy** `app/*`, `components/`, `lib/`, `config/`, `public/.well-known/` and `scripts/` into the project root.
   If the project uses `src/`, put them under `src/`.
2. **Path alias.** Imports use `@/…`. In `tsconfig.json`, set `"paths": { "@/*": ["./*"] }`
   (or `["./src/*"]` if you use `src/`).
3. **Delete or redirect the old policy page.** The new `/privacy-policy` replaces the existing one.
   Make sure only **one** privacy policy exists on the site.
4. **Environment variables.** Copy `env.example` into `.env.local` and into the hosting dashboard. Create the mailboxes
   `privacy@`, `security@` and `consent-log@`.
5. **Root layout** (`app/layout.tsx`):

   ```tsx
   import CookieBanner from "@/components/compliance/CookieBanner";
   import ConsentGatedScript from "@/components/compliance/ConsentGatedScript";
   // inside <body>, after {children}:
   <CookieBanner />
   <ConsentGatedScript category="analytics" src="https://analytics.ahrefs.com/analytics.js"
                       attrs={{ "data-key": "YOUR_AHREFS_KEY" }} />
   ```

   Remove the old always-on Ahrefs `<script>` tag.
6. **Attribution cookie.** Find the code that currently writes `hbs_attribution` and replace it with:

   ```ts
   import { captureAttribution } from "@/lib/cookie-consent";
   captureAttribution(); // writes the cookie only if the visitor allowed advertising cookies
   ```

   (`CookieBanner` already calls this on every page load, so you can usually just delete the old code.)
7. **Forms.** Replace the "Get in Touch" form on `/contact` and `/hire`:

   ```tsx
   import ConsentContactForm from "@/components/compliance/ConsentContactForm";
   <ConsentContactForm source="contact-page" />
   // "Request a call" section:
   <ConsentContactForm variant="call" source="request-call" />
   ```

   If the existing form already posts somewhere, merge that logic into `app/api/contact/route.ts`.
   Always keep the consent-record part.
8. **Footer.** Replace the "Trust & Compliance" column with `<LegalFooterColumn />` and the © line with
   `<LegalFooterBottom />`.
9. **Top bar.** Replace the two badges with `<TrustBadges />`.
10. **CTAs.** Put the matching `<CtaNote kind="…" />` directly under each button:

    | Button | `kind` |
    | --- | --- |
    | Get a free consultation · Explore Partnership · Contact | `consultation` |
    | Request a call | `requestCall` |
    | Get workflow fixed · Fix this with us · See how we fix it | `fixWorkflow` |
    | Get Free Audit / Book a service fit call | `freeAudit` |
    | Cost & ROI Calculator | `calculator` |
    | Ask about security | `security` |
    | Watch her story / testimonials | `testimonial` |
    | Clickable phone numbers | `phone` |
    | Newsletter sign-up | `newsletter` |

11. **Chat widget.** Render `<ChatDisclaimer />` at the top of the chat window. Make the bot's first message identify it
    as automated. In the chat backend, check each user message against `CHAT_PHI_PATTERNS`. If one matches, reply with
    `CHAT_PHI_REPLY` instead of sending the message to Groq or Pinecone.
12. **Animated intro** ("Opening the website in 7s"): make "Skip intro" keyboard-focusable, and respect
    `prefers-reduced-motion`. This is required for WCAG 2.2.2.
13. **Redirects** (`next.config.js` / `next.config.ts`), so that old and guessed URLs resolve:

    ```js
    async redirects() {
      return [
        { source: "/terms", destination: "/terms-of-service", permanent: true },
        { source: "/terms-and-conditions", destination: "/terms-of-service", permanent: true },
        { source: "/sms-terms", destination: "/sms-terms-and-conditions", permanent: true },
        { source: "/sms-policy", destination: "/sms-terms-and-conditions", permanent: true },
        { source: "/cookies", destination: "/cookie-policy", permanent: true },
        { source: "/privacy", destination: "/privacy-policy", permanent: true },
      ];
    }
    ```

14. Run `node scripts/check-placeholders.mjs`, then `next build`.

> **Pages Router project?** Put each `page.tsx` under `pages/<route>.tsx` (remove `export const metadata`
> and use `<Head>`), and move `app/api/contact/route.ts` logic into `pages/api/contact.ts`.

---

## 3. Asterisk footnotes: claims that can be used against HBS

Wrap every claim below with `<Asterisk id="…" />` and put `<Footnotes ids={[…]} />` at the bottom of the same section.
A footnote **qualifies** a claim. It cannot fix a claim that is untrue (FTC standard). If a claim can't be backed up, reword it.

| Claim on the site today | Footnote id | Action |
| --- | --- | --- |
| "+27%" average monthly collections | `results` | Keep the data behind it. Fill in `STAT_BASIS.collectionsPeriod`. |
| "47 → 22" days in AR | `arDays` | Same. Fill in `STAT_BASIS.arPeriod`. |
| Dr. Ruth testimonial / "Watch her story" | `testimonial` | Get a signed release. If she received anything of value, change the footnote. |
| Cost & ROI Calculator results | `calculator` | |
| "HIPAA Compliant" anywhere in body copy | `hipaa` | Change to "HIPAA-ready" or "we sign BAAs". |
| Security / "secure" / encryption claims | `security` | |
| "SOC 2" anywhere | `soc2` | Remove it unless there is a CPA report. |
| Turnaround promises ("claims out in 24 hours", "same-day") | `turnaround` | |
| Pricing on /pricing | `pricing` | |
| "Free audit" | `freeAudit` | |
| Words like "guaranteed", "100%", "never", "eliminate denials" | none | **Reword.** An asterisk can't fix an absolute claim. |

Example:

```tsx
<h3>+27%<Asterisk id="results" /> average monthly collections</h3>
<h3>47 → 22<Asterisk id="arDays" /> days in AR</h3>
<Footnotes ids={["results", "arDays"]} />
```

---

## 4. Go-live checklist

- [ ] All `TODO`s in `config/company.ts` filled in. `legalName` matches the EIN letter exactly.
- [ ] `node scripts/check-placeholders.mjs` passes.
- [ ] Only one privacy policy on the site. All 7 pages return 200, and all are linked in the footer of every page.
- [ ] On the form, the SMS, call and email boxes start **unchecked**, and the form submits with none checked.
- [ ] A test submission arrives in `LEAD_TO_EMAIL` **and** a consent record arrives in `CONSENT_LOG_EMAIL` (or the webhook).
- [ ] The cookie banner appears on the first visit. "Reject non-essential" stops Ahrefs and the attribution cookie.
      With GPC on, the advertising toggle is locked off.
- [ ] RingCentral auto-replies are set up (opt-in confirmation, HELP, STOP, START), using the text in the compliance audit doc.
- [ ] Take screenshots of the `/contact` form, with the checkboxes visible, for the 10DLC submission.
- [ ] Submit the 10DLC brand and campaign using the exact wording in the audit doc.
- [ ] The attorney has approved the final text.

---

## 5. Changing wording later

- If you change policy text, update the matching date in `POLICY_DATES`.
- If you change checkbox wording, bump `CONSENT_VERSION` in `lib/consent-text.ts`. Old records keep the text that
  person actually agreed to.
- Keep consent records for at least **5 years**.
