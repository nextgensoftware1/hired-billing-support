/**
 * Fix: home page service links. "Scheduling & Coordination" went to the treatment-plan
 * follow-up page. Use this map wherever the home page lists services, so every name
 * opens its own page.
 *
 * Usage: <Link href={serviceHref("Scheduling & Coordination")}>…</Link>
 */
export const SERVICE_LINKS: Record<string, string> = {
  "Medical Billing": "/medical/billing-rcm",
  "Medical Billing & RCM": "/medical/billing-rcm",
  "AR Management": "/medical/ar-denial-management",
  "Denial Management": "/medical/ar-denial-management",
  "Credentialing": "/medical/credentialing",
  "Payer Enrollment": "/medical/credentialing",
  "Prior Authorization": "/medical/prior-authorization",
  "MIPS Reporting": "/medical/mips",
  "Virtual Medical Assistants": "/medical/virtual-medical-assistants",
  "Insurance Verification": "/dental/insurance-verification",
  "Front Desk Support": "/dental/front-desk-support",
  "Scheduling & Coordination": "/dental/front-desk-support",
  "Dental Billing": "/dental/billing",
  "Dental Coding (CDT)": "/dental/billing",
  "Treatment Plan Follow-up": "/dental/treatment-plan-follow-up",
  "PPO Fee Schedule Review": "/dental/ppo-fee-schedule-review",
};

export const serviceHref = (name: string) => SERVICE_LINKS[name] ?? "/free-audit";
