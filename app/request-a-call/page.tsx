import type { Metadata } from "next";
import CtaLayout from "@/components/cta/CtaLayout";
import ConsentContactForm from "@/components/compliance/ConsentContactForm";
import { ROUTES } from "@/config/company";
import { SITE_URL } from "@/lib/site";

const title = "Request a Call | HBS";
const description = "Ask Hired Billing Support to contact you about billing and practice operations support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.requestCall },
  openGraph: { title, description, url: `${SITE_URL}${ROUTES.requestCall}`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RequestCallPage() {
  return (
    <CtaLayout
      eyebrow="Request a call"
      title="Tell us when to reach you"
      lead="Share your phone number and a time that works in the message field. Please do not include patient names, health information, or other sensitive data."
      formTitle="Request a call"
      formSub="A phone number is required for this request."
      form={<ConsentContactForm variant="call" source="request-a-call-page" />}
    >
      <section>
        <h2>What would you like to discuss?</h2>
        <p>
          Let us know whether your question is about billing, revenue cycle support, staffing, or another practice workflow.
        </p>
      </section>
    </CtaLayout>
  );
}
