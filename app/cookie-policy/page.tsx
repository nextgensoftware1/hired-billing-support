import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import PrivacyChoicesButton from "@/components/compliance/PrivacyChoicesButton";
import { COMPANY, POLICY_DATES, ROUTES, SHOW_VENDOR_NAMES, VENDORS, vendorDisclosure } from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `Cookie Policy | ${COMPANY.shortName}`;
const description = `Cookies and similar technologies used on ${COMPANY.domain} and how to manage them.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.cookies },
  ...socialMetadata(title, description, ROUTES.cookies),
};

const C = COMPANY;

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      lastUpdated={POLICY_DATES.cookies}
      showToc={false}
      sections={[
        {
          id: "about",
          title: "About This Policy",
          body: (
            <Clause n="1.1">
              This Cookie Policy explains how {C.legalName} uses cookies, local storage, pixels, scripts and
              similar technologies (together, &quot;cookies&quot;) on {C.domain}. It supplements our Privacy Policy.
            </Clause>
          ),
        },
        {
          id: "list",
          title: "Cookies We Use",
          body: (
            <table>
              <thead>
                <tr>
                  <th>Name / technology</th>
                  <th>Provider</th>
                  <th>Purpose</th>
                  <th>Category</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Session and security cookies</td><td>{C.abbr} / {vendorDisclosure(VENDORS.hosting, "our website hosting provider")}</td><td>Operate the Site and protect forms against spam and abuse</td><td>Strictly necessary</td><td>Session</td></tr>
                <tr><td>hbs_consent</td><td>{C.abbr}</td><td>Records your cookie preferences</td><td>Strictly necessary</td><td>12 months</td></tr>
                <tr><td>hbs_attribution</td><td>{C.abbr}</td><td>Stores advertising click identifiers, campaign parameters, landing page and referrer to measure which campaigns generate inquiries</td><td>Advertising</td><td>90 days</td></tr>
                <tr><td>{vendorDisclosure(`${VENDORS.analytics} Web Analytics`, "Website analytics")}</td><td>{vendorDisclosure(VENDORS.analytics, "our website analytics provider")}</td><td>Aggregate visit and page-view statistics</td><td>Analytics</td><td>As set by provider</td></tr>
                <tr><td>Chat session storage</td><td>{vendorDisclosure(VENDORS.chatPlatform, "our chat platform")}</td><td>Maintains your chat session while you browse</td><td>Functional</td><td>Session</td></tr>
                {SHOW_VENDOR_NAMES
                  ? VENDORS.adPlatforms.map((p) => (
                    <tr key={p}><td>{p} conversion tag</td><td>{p}</td><td>Measures conversions from our advertising</td><td>Advertising</td><td>As set by provider</td></tr>
                  ))
                  : <tr><td>Advertising conversion tags</td><td>our advertising partners</td><td>Measures conversions from our advertising</td><td>Advertising</td><td>As set by provider</td></tr>}
              </tbody>
            </table>
          ),
        },
        {
          id: "choices",
          title: "Your Choices",
          body: (
            <>
              <Clause n="3.1">
                You may disable analytics and advertising cookies at any time through{" "}
                <PrivacyChoicesButton>Your Privacy Choices</PrivacyChoicesButton>. Advertising and analytics
                cookies are not set until you have been presented with that choice.
              </Clause>
              <Clause n="3.2">
                We treat a Global Privacy Control signal as a request to opt out of advertising cookies and of the
                sale or sharing of personal information.
              </Clause>
              <Clause n="3.3">
                You may also block or delete cookies through your browser settings. Strictly necessary cookies
                cannot be disabled without impairing the Site.
              </Clause>
            </>
          ),
        },
        {
          id: "health",
          title: "No Health-Related Tracking",
          body: (
            <Clause n="4.1">
              The Site does not collect protected health information, and {C.abbr} does not place tracking
              technologies on any system used to process patient information.
            </Clause>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              <a href={`mailto:${C.emails.privacy}`}>{C.emails.privacy}</a> · {C.phones.support}
            </p>
          ),
        },
      ]}
    />
  );
}
