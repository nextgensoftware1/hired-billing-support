import type { Metadata } from "next";
import CtaLayout, { ctaStyles as s } from "@/components/cta/CtaLayout";
import ConsentContactForm from "@/components/compliance/ConsentContactForm";
import { Asterisk, Footnotes } from "@/components/compliance/Asterisk";
import { COMPANY, ROUTES } from "@/config/company";
import { SITE_URL } from "@/lib/site";

const title = `Free Billing Workflow Review | ${COMPANY.shortName}`;
const description = "A free, no-obligation review of your billing workflow. Patient-level data is reviewed only after a Business Associate Agreement is signed.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.freeAudit },
  openGraph: { title, description, url: `${SITE_URL}${ROUTES.freeAudit}`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function FreeAuditPage() {
  return (
    <CtaLayout
      eyebrow="Free audit"
      title="Find out where your revenue is getting stuck"
      lead={
        <>
          A free, no-obligation review of your billing workflow<Asterisk id="freeAudit" />. We look at the process
          first. Patient-level data is reviewed only after a signed Business Associate Agreement.
        </>
      }
      formTitle="Request your free review"
      formSub="No patient data needed to get started."
      form={<ConsentContactForm variant="audit" source="free-audit-page" />}
      footnotes={<Footnotes ids={["freeAudit"]} />}
    >
      <div className={s.block}>
        <h2>Two stages, your choice</h2>
        <div className={s.cards}>
          <div className={s.card}>
            <p className={s.cardTag}>Stage 1 · No PHI</p>
            <h3>Workflow review</h3>
            <p>
              A 30-minute call about your claim workflow, denial trends, AR aging totals, payer mix and staffing.
              Summary numbers only.
            </p>
          </div>
          <div className={s.card}>
            <p className={s.cardTag}>Stage 2 · After BAA</p>
            <h3>Data review</h3>
            <p>
              If you want a deeper look, we sign a BAA first. Then we review claim-level reports inside your
              systems or through a secure, BAA-covered channel. Never by email or this website.
            </p>
          </div>
        </div>
      </div>

      <div className={s.block}>
        <h2>What you get</h2>
        <ul className={s.checks}>
          <li>Where claims are being denied or delayed, and the likely causes</li>
          <li>AR buckets that need attention first</li>
          <li>Front-end gaps: eligibility, authorizations, charge entry</li>
          <li>A short written summary with practical next steps</li>
        </ul>
      </div>

      <div className={s.block}>
        <h2>Before you send anything</h2>
        <p>
          Please don&apos;t upload or email patient reports, EOBs or claim lists before a BAA is in place. If you
          already have one with us, your account manager will set up a secure way to share files.
        </p>
      </div>
    </CtaLayout>
  );
}
