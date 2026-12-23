/**
 * Pricing page content. Rates, plans and FAQ answers are the ones on the live
 * Pricing page (Dec 2026). The FAQ there says dental and medical practices pay the
 * same rates, so medical roles use the same rates as their dental equivalents.
 * Owner to confirm: the medical coder rate ($12, same as the dental coder).
 */

export type Role = { id: string; name: string; does: string; rate: number };

export const roles: Record<"dental" | "medical", Role[]> = {
  dental: [
    { id: "front-desk", name: "Front desk & scheduling", does: "Calls, scheduling, reminders and check-in prep", rate: 7 },
    { id: "verification", name: "Insurance verification coordinator", does: "Eligibility, benefits breakdowns and coverage notes", rate: 10 },
    { id: "prior-auth", name: "Prior authorization specialist", does: "Submissions, payer follow-up and status tracking", rate: 10 },
    { id: "billing", name: "Billing, AR & denials specialist", does: "Claims, posting, follow-up and appeals", rate: 10 },
    { id: "coder", name: "Dental coder", does: "CDT coding and claim review", rate: 12 },
    { id: "assistant", name: "Virtual dental assistant", does: "Charts, referrals, messages and admin tasks", rate: 10 },
  ],
  medical: [
    { id: "front-desk", name: "Front desk & scheduling", does: "Calls, scheduling, reminders and check-in prep", rate: 7 },
    { id: "verification", name: "Eligibility & benefits coordinator", does: "Coverage checks before every visit, with notes in the chart", rate: 10 },
    { id: "prior-auth", name: "Prior authorization specialist", does: "Submissions, payer follow-up and status tracking", rate: 10 },
    { id: "billing", name: "Medical biller, AR & denials", does: "Claims, posting, follow-up and appeals", rate: 10 },
    { id: "coder", name: "Medical coder", does: "CPT, HCPCS and ICD-10 coding and claim review", rate: 12 },
    { id: "assistant", name: "Virtual medical assistant", does: "Inbox, refills, referrals and admin tasks", rate: 10 },
  ],
};

export const software = {
  dental: ["Dentrix", "Dentrix Ascend", "Eaglesoft", "Open Dental", "Curve Dental"],
  medical: ["athenahealth", "eClinicalWorks", "NextGen", "AdvancedMD", "Tebra (Kareo)", "DrChrono", "Epic", "Oracle Health (Cerner)"],
};

/**
 * In-house comparison used by the live calculator: $1,979 a month for 20 hours a week
 * of front desk work = about $22.83 an hour with benefits (US median wage, BLS May 2025,
 * plus employer benefit costs, BLS ECEC). Visitors can change it to what they pay.
 */
export const IN_HOUSE_FRONT_DESK_HOURLY = 22.83;
export const WEEKS_PER_MONTH = 52 / 12;

export const rcm = {
  percent: 0.05,
  startupPerProvider: 200,
  customQuoteOver: 100_000,
  startupIncludes: ["Claims, posting, AR and denials", "Insurance verification", "Monthly revenue report", "5 free payer enrollments: Medicare, Medicaid and 3 commercial plans you choose"],
  fullIncludes: ["Claims, posting, AR, denials and verification", "Appeals and old AR recovery", "Weekly AR and denial reports", "No monthly minimum, no tiers, no per-claim fees"],
};

export const growth = {
  price: 499,
  includes: ["SEO: local search and website content", "Social media management", "A marketing plan built around your goals and patient mix", "Website management"],
  note: "Ad spend and tool costs are paid directly by your practice.",
};

export const faq = [
  { q: "Is pricing different for dental and medical practices?", a: "No. Dental and medical practices pay the same rates." },
  { q: "What is the minimum for remote staff?", a: "20 hours a week per specialist. Rates run from $7 to $12 an hour and are confirmed in writing before work starts." },
  { q: "How does the RCM monthly minimum work?", a: "Established practices pay 5% of monthly collections with no minimum. New practices pay 5% or $200 per billing provider, whichever is higher. For example, 2 providers collecting $6,000: 5% is $300, the minimum is $400, so the fee is $400." },
  { q: "Can I hire one specialist without outsourcing all my billing?", a: "Yes. Keep billing in-house and add one remote specialist for AR, verification or the front desk." },
  { q: "What do new practices get?", a: "Practices open less than 12 months pay the higher of 5% or $200 per billing provider, and get 5 free payer enrollments: Medicare, Medicaid and 3 commercial plans. Payers control approvals and timelines." },
  { q: "Do I need to change my software?", a: "No. Our team works inside the EHR or practice management system you already use." },
  { q: "Do you sign a Business Associate Agreement?", a: "Yes, before our team sees any patient information." },
  { q: "Are there setup fees or long contracts?", a: "Any setup charge and the notice period are written in your proposal before you sign. Custom pricing depends on staffing needs, workload and the number of providers." },
];
