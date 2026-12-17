import type { Metadata } from "next";
import Link from "next/link";
import CtaLayout, { ctaStyles as s } from "@/components/cta/CtaLayout";
import ConsentContactForm from "@/components/compliance/ConsentContactForm";
import { COMPANY, ROUTES } from "@/config/company";

export const metadata: Metadata = {
  title: `Request a Call | ${COMPANY.shortName}`,
  description: "Tell us when to reach you and a Hired Billing Support specialist will call you during business hours.",
  alternates: { canonical: ROUTES.requestCall },
};

export default function RequestCallPage() {
  return (
    <CtaLayout
      eyebrow="Request a call"
      title="We'll call you"
      lead={`Leave your number and a good time to reach you. A billing specialist will call during business hours (${COMPANY.businessHoursForCallbacks}).`}
      formTitle="Request a call"
      formSub={`We will call you at the number you provide during business hours. Calls may be recorded.`}
      form={<ConsentContactForm variant="call" source="request-call-page" />}
    >
      <div className={s.block}>
        <h2>What to expect</h2>
        <ol className={s.steps}>
          <li>
            <strong>A short call</strong>
            <span>Usually 15 to 30 minutes with a billing specialist.</span>
          </li>
          <li>
            <strong>No patient details needed</strong>
            <span>We&apos;ll talk about your workflow, payers and goals. Please don&apos;t share patient information.</span>
          </li>
          <li>
            <strong>Clear next steps</strong>
            <span>
              A proposal, a <Link href={ROUTES.freeAudit}>free workflow review</Link>, or simply answers to your
              questions.
            </span>
          </li>
        </ol>
      </div>

      <div className={s.block}>
        <h2>About our calls</h2>
        <p>
          Calls may be recorded for quality and training, and we&apos;ll tell you at the start if a call is recorded.
          We only call at the number you give us, and you can ask us to stop at any time. See our{" "}
          <Link href={ROUTES.communications}>Communications Policy</Link>.
        </p>
      </div>
    </CtaLayout>
  );
}
