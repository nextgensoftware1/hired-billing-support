# HBS compliance integration notes

Integrated the supplied compliance package into the supplied previous HBS Next.js project.

Added legal routes: /terms-of-service, /privacy-policy, /sms-terms-and-conditions, /communications-policy, /cookie-policy, /hipaa-security, /accessibility.
Added cookie consent UI with Global Privacy Control support and gated Ahrefs analytics; removed the old always-on attribution component from root layout.
Added /api/contact consent endpoint and ConsentContactForm component (not yet swapped into existing contact form, to preserve its existing behavior).
Added legal footer links and privacy-preferences opener.
Added security.txt, consent text/cookie helpers and placeholder-check script.

IMPORTANT PRE-LAUNCH BLOCKERS:
- config/company.ts includes unverified legal entity, address, contact, vendor and staff-location details.
- privacy/security mailboxes must exist.
- STAT_BASIS still has placeholder values.
- Legal text needs authorized legal review.
- Existing contact form remains unchanged; wire ConsentContactForm only after reconciling existing form delivery/CRM/attribution logic.
- ChatDisclaimer and PHI patterns are provided but are not wired into the existing chatbot/backend yet.
- TrustBadges/CtaNote/Asterisk are provided but not globally substituted into existing marketing claims.
- Verify RESEND_API_KEY, LEAD_FROM_EMAIL, LEAD_TO_EMAIL, CONSENT_LOG_EMAIL and/or CONSENT_WEBHOOK_URL in deployment environment.
- Do not deploy until the company configuration and placeholders are resolved.

No existing site theme, navigation layout, service pages, or unrelated page content was intentionally redesigned.
