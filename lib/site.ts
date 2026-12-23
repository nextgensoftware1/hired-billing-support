import { practices } from "./practices";
import { services } from "./services";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hiredbillingsupport.com";

export const socialMetadata = (title: string, description: string, path: string) => ({
  openGraph: { title, description, url: `${SITE_URL}${path}`, type: "website" as const },
  twitter: { card: "summary_large_image" as const, title, description },
});

export const company = {
  name: "Hired Billing Support",
  short: "HBS",
  email: "hello@hiredbillingsupport.com",
  salesPhone: "+1 607 292 2092",
  address: { street: "30 Bridge Road", city: "Nanuet", region: "NY", postal: "10954", country: "US" },
};

/** Calls to action used on every page */
export const cta = {
  audit: { label: "Get Free Audit", href: "/free-audit" },
  hire: { label: "Hire Now", href: "/hire" },
  costComparison: "/pricing#dental",
  ruthVideo: "/dental#dr-ruth",
};

const blurbs: Record<string, string> = {
  "insurance-verification": "No more hold time before every visit",
  billing: "Clean claims, sent the first time",
  "ar-denial-management": "Shrink the 90-day column",
  "ppo-fee-schedule-review": "Stop writing off what you're owed",
  "front-desk-support": "Overflow, lunch, recall, no-shows",
  "treatment-plan-follow-up": "Get unscheduled treatment booked",
};

/** Dropdown and footer list, built from lib/services.ts */
export const dentalServices = services.map((s) => ({ name: s.name, href: `/dental/${s.slug}`, blurb: blurbs[s.slug] ?? "" }));

// Dropdown order
const order = ["general-family", "pediatric", "orthodontics", "oral-surgery-periodontics", "dso"];

export const practiceLinks = practices
  .slice()
  .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
  .map((p) => ({ name: p.name, href: `/dental/${p.slug}` }));

/** Top menu links plus the "Get Free Audit" button. */
export const mainNav = [
  { name: "Dental", href: "/dental", menu: "dental" as const },
  { name: "Medical", href: "/medical", menu: "medical" as const },
  { name: "Pricing", href: "/pricing" },
  { name: "Practice Growth", href: "/practice-growth" },
  // Points at the existing case studies until /success-stories is built; then redirect /case-study there
  { name: "Success Stories", href: "/case-study" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

/**
 * Medical dropdown, column 1: the roles our people fill in your practice.
 * Each role links to the service page for that work.
 */
export const medicalRoles = [
  { role: "Medical billers", service: "Billing & RCM", blurb: "Claims sent daily, payments posted", href: "/medical/billing-rcm" },
  { role: "Certified coders", service: "Coding & audits", blurb: "Every visit coded from the note", href: "/medical/coding-audits" },
  { role: "AR & denial specialists", service: "AR & denials", blurb: "Unpaid claims worked, denials appealed", href: "/medical/ar-denial-management" },
  { role: "Credentialing specialists", service: "Credentialing", blurb: "Providers enrolled and revalidated on time", href: "/medical/credentialing" },
  { role: "Authorization coordinators", service: "Prior auth & eligibility", blurb: "Coverage checked, approvals before the visit", href: "/medical/prior-authorization" },
  { role: "Quality reporting analysts", service: "MIPS reporting", blurb: "Your MIPS score tracked all year", href: "/medical/mips" },
  { role: "Virtual medical assistants", service: "Virtual assistants", blurb: "Phones, scheduling, inbox and refills", href: "/medical/virtual-medical-assistants" },
];

/** Medical dropdown, column 2 */
export const medicalSpecialties = [
  { name: "Psychiatry & behavioral health", href: "/medical/psychiatry" },
  { name: "Orthopedics", href: "/medical/orthopedics" },
  { name: "Cardiology", href: "/medical/cardiology" },
  { name: "OB/GYN", href: "/medical/ob-gyn" },
  { name: "Endocrinology", href: "/medical/endocrinology" },
  { name: "Neurology", href: "/medical/neurology" },
];

/** Medical dropdown, column 3: practice types, then organizations */
export const medicalPracticeTypes = [
  { name: "New & start-up practices", href: "/medical/new-practices" },
  { name: "Small practices (1–5 providers)", href: "/medical/small-practices" },
  { name: "Medical groups & multi-location", href: "/medical/medical-groups" },
  { name: "FQHCs & health centers", href: "/medical/fqhc" },
  { name: "Article 28 facilities (NY)", href: "/medical/article-28-facilities" },
];
export const medicalOrganizations = [
  { name: "MSOs & billing companies", href: "/medical/mso-and-billing-companies" },
  { name: "Care coordination teams", href: "/medical/care-coordination" },
  { name: "Labs & imaging centers", href: "/medical/labs-and-imaging" },
  { name: "Health plans & payers", href: "/medical/payers" },
];

/** Footer-only links (moved out of the top menu) */
export const companyLinks = [
  { name: "About HBS", href: "/about" },
  { name: "Resources & blog", href: "/blog" },
  { name: "Videos", href: "/videos" },
  { name: "Security & HIPAA", href: "/security" },
  { name: "Contact", href: "/contact" },
];
