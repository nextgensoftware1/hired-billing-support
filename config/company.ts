/**
 * SINGLE SOURCE OF TRUTH for every legal page, form and footer.
 *
 * ⚠️  BEFORE GOING LIVE: replace every value marked TODO.
 *     10DLC reviewers reject sites with leftover placeholder text
 *     like bracketed placeholders. Run `node scripts/check-placeholders.mjs`
 *     (see README) to make sure none are left.
 */

export const COMPANY = {
  legalName: "Hired Billing Support LLC", // must match IRS EIN letter EXACTLY
  shortName: "Hired Billing Support",
  entityDescription: "a New York limited liability company", // TODO: confirm state of formation
  abbr: "HBS",
  website: "https://www.hiredbillingsupport.com",
  domain: "hiredbillingsupport.com",
  address: {
    line1: "30 Bridge Road",
    city: "Nanuet",
    state: "NY",
    zip: "10954",
    country: "United States",
  },
  phones: {
    support: "+1 (607) 260-1528",
    supportTel: "+16072601528",
    sales: "+1 (607) 292-2092",
    salesTel: "+16072922092",
    billing: "+1 (607) 327-6171",
    billingTel: "+16073276171",
  },
  emails: {
    general: "hello@hiredbillingsupport.com",
    privacy: "privacy@hiredbillingsupport.com", // TODO: create this mailbox
    security: "security@hiredbillingsupport.com", // TODO: create this mailbox
  },
  /** The number HBS texts from (RingCentral 10DLC number). */
  smsNumber: "+1 (607) 260-1528", // TODO: confirm the RingCentral SMS-enabled number
  /** Hours for non-urgent calls/texts, recipient's local time. */
  contactHours: "8:00 a.m. to 8:00 p.m.",
  businessHoursForCallbacks: "9:00 a.m. to 6:00 p.m. ET, Monday to Friday",
  governingCounty: "Rockland County",
  governingFederalDistrict: "Southern District of New York",
} as const;

/** Countries where HBS staff/contractors work. Shown in Privacy + HIPAA pages. */
export const STAFF_LOCATIONS = ["the United States", "Pakistan"]; // TODO: confirm

/**
 * VENDOR DISCLOSURE
 * NAME_VENDORS = false (recommended): policies describe vendors by CATEGORY only
 *   ("our telecommunications and text-messaging provider"). Legally sufficient
 *   (CCPA requires categories; 10DLC and HIPAA do not require names) and you
 *   never have to edit the policy when you switch tools.
 * NAME_VENDORS = true: policies name each vendor below. Keep the list TRUE.
 *
 * Either way, keep VENDOR_NAMES accurate: it is your internal record and what
 * you send prospects during security review.
 */
export const NAME_VENDORS = false;

export const VENDOR_NAMES = {
  calling: "RingCentral",
  email: "Google Workspace", // TODO: or "Microsoft 365"
  formEmail: "Resend",
  chatAI: ["Groq", "Pinecone"],
  analytics: "Ahrefs",
  crm: "HubSpot", // TODO: your CRM
  hosting: "Vercel", // TODO: your host
  chatPlatform: "HBS chat widget", // TODO: confirm
  adPlatforms: ["Google Ads", "Meta", "LinkedIn"] as string[], // TODO: only those you actually run
};

/** Kept for backwards compatibility with earlier imports. */
export const VENDORS = VENDOR_NAMES;

/** Do you hold a SOC 2 report from a CPA firm? Controls the badge text. */
export const HAS_SOC2_REPORT = false; // TODO

/** Days to notify clients of a security incident involving their PHI. */
export const INCIDENT_NOTICE_BUSINESS_DAYS = 5;

/** Update these when the text of a policy changes. Shown on each page. */
export const POLICY_DATES = {
  terms: "December 18, 2026",
  privacy: "December 18, 2026",
  sms: "December 18, 2026",
  communications: "December 18, 2026",
  cookies: "December 18, 2026",
  hipaa: "December 18, 2026",
  accessibility: "December 18, 2026",
};

export const ROUTES = {
  terms: "/terms-of-service",
  privacy: "/privacy-policy",
  sms: "/sms-terms-and-conditions",
  communications: "/communications-policy",
  cookies: "/cookie-policy",
  hipaa: "/hipaa-security",
  accessibility: "/accessibility",
  contact: "/contact",
  hire: "/hire",
  freeAudit: "/free-audit",
  requestCall: "/request-a-call",
} as const;

export const fullAddress = () =>
  `${COMPANY.address.line1}, ${COMPANY.address.city}, ${COMPANY.address.state} ${COMPANY.address.zip}`;

export const abs = (path: string) => `${COMPANY.website}${path}`;

/**
 * Basis for the marketing stats shown with an asterisk (+27%, 47 → 22 days).
 * Keep the underlying data on file. Example: "the 12 months ending June 30, 2026".
 */
export const STAT_BASIS = {
  collectionsPeriod: "[measurement period]", // TODO
  arPeriod: "the measured client period",
};
