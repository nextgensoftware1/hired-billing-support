import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import { COMPANY, POLICY_DATES, ROUTES } from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `Accessibility | ${COMPANY.shortName}`;
const description = `Accessibility statement for ${COMPANY.domain}.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.accessibility },
  ...socialMetadata(title, description, ROUTES.accessibility),
};

const C = COMPANY;

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      lastUpdated={POLICY_DATES.accessibility}
      showToc={false}
      sections={[
        {
          id: "commitment",
          title: "Our Commitment",
          body: (
            <Clause n="1.1">
              {C.legalName} is committed to making {C.domain} accessible to individuals with disabilities. We
              design and test the website with reference to the Web Content Accessibility Guidelines (WCAG) 2.1,
              Level AA.
            </Clause>
          ),
        },
        {
          id: "measures",
          title: "Measures Taken",
          body: (
            <Clause n="2.1">
              Measures include keyboard-operable navigation, text alternatives for images, labelled form fields,
              sufficient color contrast, the ability to pause or skip animated content, and periodic review of new
              content.
            </Clause>
          ),
        },
        {
          id: "feedback",
          title: "Feedback and Assistance",
          body: (
            <Clause n="3.1">
              If you encounter a barrier on this website, please contact us at{" "}
              <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a> or{" "}
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a>. We will provide the information you
              need through an alternative means and work to remediate the issue promptly.
            </Clause>
          ),
        },
      ]}
    />
  );
}
