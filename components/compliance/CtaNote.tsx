import Link from "next/link";
import type { ReactNode } from "react";
import { COMPANY, ROUTES } from "@/config/company";
import styles from "./compliance.module.css";

/**
 * Small-print line placed directly under a CTA button.
 *
 *   <button>Request a call</button>
 *   <CtaNote kind="requestCall" />
 */
const NOTES: Record<string, ReactNode> = {
  // "Get a free consultation", "Explore Partnership", "Contact" — header/hero/footer buttons
  consultation: <>Free, no-obligation consultation. Business inquiries only.</>,

  // "Request a call" (closing section)
  requestCall: (
    <>
      We will call you at the number you provide during business hours ({COMPANY.businessHoursForCallbacks}).
      Calls may be recorded.
    </>
  ),

  // "Get workflow fixed", "Fix this with us", "See how we fix it"
  fixWorkflow: <>Free, no-obligation review. Please do not share patient information here.</>,

  // "Get Free Audit"
  freeAudit: (
    <>
      A 30-minute review of your billing workflow. If we need patient-level reports, we will sign a Business
      Associate Agreement before you send any data.
    </>
  ),

  // "Cost & ROI Calculator"
  calculator: (
    <>Estimates for illustration only. Actual results depend on your payer mix, volume and processes.</>
  ),

  // "Ask about security"
  security: (
    <>
      Request our security overview and Business Associate Agreement. See{" "}
      <Link href={ROUTES.hipaa}>HIPAA &amp; Security</Link>.
    </>
  ),

  // "Watch her story" / testimonial blocks
  testimonial: <>Shared with the client&apos;s permission. The client was not compensated. Individual results vary.</>,

  // Under clickable phone numbers
  phone: <>Calls may be recorded for quality and training.</>,

  // Newsletter / email sign-up
  newsletter: (
    <>
      Unsubscribe at any time. See our <Link href={ROUTES.privacy}>Privacy Policy</Link>.
    </>
  ),
};

export type CtaNoteKind = keyof typeof NOTES;

export default function CtaNote({ kind, className }: { kind: CtaNoteKind; className?: string }) {
  return (
    <p className={`${styles.ctaNote} ${className ?? ""}`} style={{ marginTop: 40 }}>
      {NOTES[kind]}
    </p>
  );
}
