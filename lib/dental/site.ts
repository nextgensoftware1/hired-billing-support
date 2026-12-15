import { practices } from "./practices";
import { services } from "./services";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hiredbillingsupport.com";

export const company = {
  name: "Hired Billing Support",
  short: "HBS",
  email: "hello@hiredbillingsupport.com",
  salesPhone: "+1 607 292 2092",
  address: { street: "30 Bridge Road", city: "Nanuet", region: "NY", postal: "10954", country: "US" },
};

/** Calls to action used on every page */
export const cta = {
  audit: { label: "Get Free Audit", href: "/contact" },
  hire: { label: "Hire Now", href: "/pricing" },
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

export const mainNav = [
  { name: "Dental", href: "/dental", menu: "dental" as const },
  { name: "Medical", href: "/medical" },
  { name: "Pricing", href: "/pricing" },
  { name: "MIPS", href: "/mips" },
  { name: "Practice Growth", href: "/practice-growth" },
  { name: "Results", href: "/results" },
  { name: "Company", href: "/about" },
];
