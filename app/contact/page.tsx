import type { Metadata } from "next";
import Link from "next/link";
import CtaLayout, { ctaStyles as s } from "@/components/cta/CtaLayout";
import ConsentContactForm from "@/components/compliance/ConsentContactForm";
import CtaNote from "@/components/compliance/CtaNote";
import { COMPANY, ROUTES, fullAddress } from "@/config/company";

export const metadata: Metadata = {
  title: `Contact Us | ${COMPANY.shortName}`,
  description: "Talk to Hired Billing Support about medical and dental billing, AR, denials, credentialing and front-desk support.",
  alternates: { canonical: ROUTES.contact },
};

const C = COMPANY;

export default function ContactPage() {
  return (
    <CtaLayout
      eyebrow="Contact"
      title="Talk to our billing team"
      lead="Questions about billing, AR, denials or credentialing? Send us a note or call. A real person replies within one business day."
      formTitle="Send us a message"
      formSub="Business inquiries only. We reply within one business day."
      form={<ConsentContactForm variant="contact" source="contact-page" />}
    >
      <div className={s.block}>
        <h2>Call the right team</h2>
        <div className={s.cards}>
          <div className={s.card}>
            <p className={s.cardTag}>Customer support</p>
            <h3>
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a>
            </h3>
            <p>Existing clients and general questions.</p>
          </div>
          <div className={s.card}>
            <p className={s.cardTag}>Sales</p>
            <h3>
              <a href={`tel:${C.phones.salesTel}`}>{C.phones.sales}</a>
            </h3>
            <p>New practices, pricing and partnerships.</p>
          </div>
          <div className={s.card}>
            <p className={s.cardTag}>Billing</p>
            <h3>
              <a href={`tel:${C.phones.billingTel}`}>{C.phones.billing}</a>
            </h3>
            <p>Questions about an HBS invoice.</p>
          </div>
          <div className={s.card}>
            <p className={s.cardTag}>Email</p>
            <h3>
              <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a>
            </h3>
            <p>{fullAddress()}</p>
          </div>
        </div>
        <CtaNote kind="phone" />
      </div>

      <div className={s.block}>
        <h2>What happens next</h2>
        <ol className={s.steps}>
          <li>
            <strong>We read your message</strong>
            <span>A billing specialist, not a bot, reviews what you sent.</span>
          </li>
          <li>
            <strong>We reply within one business day</strong>
            <span>By email, or by phone if you prefer.</span>
          </li>
          <li>
            <strong>We suggest next steps</strong>
            <span>
              Often a short call or a <Link href={ROUTES.freeAudit}>free workflow review</Link>. No obligation.
            </span>
          </li>
        </ol>
      </div>

      <div className={s.block}>
        <h2>Prefer a call?</h2>
        <p>
          Tell us when to reach you and we&apos;ll call during business hours.{" "}
          <Link href={ROUTES.requestCall}>Request a call</Link>
        </p>
      </div>

      <div className={s.block}>
        <h2>Visit our office</h2>
        <p>Hired Billing Support is based in Nanuet, New York.</p>
        <iframe
          className={s.map}
          title="Hired Billing Support office in Nanuet, New York"
          src="https://www.google.com/maps?q=30%20Bridge%20Road%2C%20Nanuet%2C%20NY%2010954&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </CtaLayout>
  );
}
