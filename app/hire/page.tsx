import type { Metadata } from "next";
import CtaLayout, { ctaStyles as s } from "@/components/cta/CtaLayout";
import ConsentContactForm from "@/components/compliance/ConsentContactForm";
import { Asterisk, Footnotes } from "@/components/compliance/Asterisk";
import { COMPANY, ROUTES } from "@/config/company";

export const metadata: Metadata = {
  title: `Explore a Partnership | ${COMPANY.shortName}`,
  description: "See how a partnership with Hired Billing Support works, from consultation and BAA to go-live and monthly reporting.",
  alternates: { canonical: ROUTES.hire },
};

export default function HirePage() {
  return (
    <CtaLayout
      eyebrow="Explore a partnership"
      title="Billing support that works inside your systems"
      lead="Our team works directly in your PM, EHR and clearinghouse, under a signed BAA. Start with a free consultation and we'll recommend the right scope."
      formTitle="Request a free consultation"
      formSub="Tell us about your practice. We'll reply within one business day."
      form={<ConsentContactForm variant="partnership" source="hire-page" />}
      footnotes={<Footnotes ids={["results", "arDays"]} />}
    >
      <div className={s.block}>
        <h2>Results from current clients</h2>
        <div className={s.stats}>
          <div className={s.stat}>
            <p className={s.statNum}>
              +27%<Asterisk id="results" />
            </p>
            <p className={s.statLabel}>average monthly collections for medical clients</p>
          </div>
          <div className={s.stat}>
            <p className={s.statNum}>
              47 → 22<Asterisk id="arDays" />
            </p>
            <p className={s.statLabel}>average days in AR</p>
          </div>
        </div>
      </div>

      <div className={s.block}>
        <h2>How a partnership starts</h2>
        <ol className={s.steps}>
          <li>
            <strong>Free consultation</strong>
            <span>A 30-minute call about your specialty, payers, volume and pain points.</span>
          </li>
          <li>
            <strong>Proposal and Service Agreement</strong>
            <span>Clear scope, pricing and reporting, in writing.</span>
          </li>
          <li>
            <strong>Business Associate Agreement</strong>
            <span>Signed before we access any patient information. We can use your BAA or ours.</span>
          </li>
          <li>
            <strong>You grant access</strong>
            <span>You create named, MFA-protected accounts for our team and can revoke them at any time.</span>
          </li>
          <li>
            <strong>Go-live and monthly reporting</strong>
            <span>A dedicated team, regular updates and a monthly performance report.</span>
          </li>
        </ol>
      </div>

      <div className={s.block}>
        <h2>What we can take on</h2>
        <ul className={s.checks}>
          <li>Medical and dental billing, claims and payment posting</li>
          <li>AR follow-up and denial management</li>
          <li>Coding and audits</li>
          <li>Credentialing and payer enrollment</li>
          <li>Eligibility, benefits and prior authorization</li>
          <li>Front-desk and virtual assistant support</li>
          <li>MIPS reporting</li>
        </ul>
      </div>
    </CtaLayout>
  );
}
