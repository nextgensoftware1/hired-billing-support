import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { legalStyles as s } from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import PrivacyChoicesButton from "@/components/compliance/PrivacyChoicesButton";
import { COMPANY, NAME_VENDORS, POLICY_DATES, ROUTES, STAFF_LOCATIONS, VENDOR_NAMES as V, fullAddress } from "@/config/company";

export const metadata: Metadata = {
  title: `Privacy Policy | ${COMPANY.shortName}`,
  description: `How ${COMPANY.legalName} collects, uses, discloses and protects personal information.`,
  alternates: { canonical: ROUTES.privacy },
};

const C = COMPANY;
const list = (a: string[]) =>
  a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective={POLICY_DATES.privacy}
      lastUpdated={POLICY_DATES.privacy}
      intro={
        <p>
          This Privacy Policy describes how {C.legalName} collects, uses, discloses and safeguards personal
          information in connection with {C.domain} and our business communications. Mobile telephone numbers
          and text messaging consent are addressed in Section 5. Information we process for clients as a HIPAA
          business associate is addressed in Section 12.
        </p>
      }
      sections={[
        {
          id: "scope",
          title: "Scope",
          body: (
            <>
              <Clause n="1.1">
                This Privacy Policy applies to personal information that {C.legalName} (&quot;{C.abbr}&quot;,
                &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) collects through the website located at {C.domain}{" "}
                (the &quot;Site&quot;), our automated chat assistant, and our telephone, text message and email
                communications with business contacts, prospective clients and Site visitors.
              </Clause>
              <Clause n="1.2">
                This Privacy Policy does not govern protected health information (&quot;PHI&quot;) that {C.abbr}{" "}
                processes on behalf of its clients under a business associate agreement. That information is
                governed by the applicable business associate agreement and by the Health Insurance Portability
                and Accountability Act of 1996 and its implementing regulations (&quot;HIPAA&quot;), as described in
                Section 12.
              </Clause>
            </>
          ),
        },
        {
          id: "collect",
          title: "Information We Collect",
          body: (
            <>
              <Clause n="2.1">We collect the following categories of personal information:</Clause>
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Examples</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Identifiers and professional contact details</td>
                    <td>Name, business email address, telephone and mobile number, practice or company name, job title, state</td>
                    <td>You, through forms, calls, email and chat</td>
                  </tr>
                  <tr>
                    <td>Inquiry content</td>
                    <td>Services of interest, messages, chat transcripts, call notes and, with notice, call recordings</td>
                    <td>You</td>
                  </tr>
                  <tr>
                    <td>Consent records</td>
                    <td>Consent language presented, date and time, IP address, page URL, opt-in and opt-out history</td>
                    <td>Collected automatically when you give or withdraw consent</td>
                  </tr>
                  <tr>
                    <td>Internet and device activity</td>
                    <td>IP address, browser type, pages viewed, referring URL, landing page</td>
                    <td>Collected automatically through cookies and similar technologies</td>
                  </tr>
                  <tr>
                    <td>Advertising attribution data</td>
                    <td>Advertising click identifiers (such as gclid, fbclid and msclkid) and campaign (UTM) parameters</td>
                    <td>Collected automatically from the link you followed</td>
                  </tr>
                  <tr>
                    <td>Commercial information</td>
                    <td>Contracts, billing contacts, invoices and payment status</td>
                    <td>You and your organization</td>
                  </tr>
                </tbody>
              </table>
              <Clause n="2.2">
                We do not request, and you should not submit, PHI or sensitive personal information through the
                Site, the chat assistant, or text messages.
              </Clause>
            </>
          ),
        },
        {
          id: "use",
          title: "How We Use Personal Information",
          body: (
            <>
              <Clause n="3.1">We use personal information for the following business purposes:</Clause>
              <ol type="a">
                <li>to respond to inquiries, schedule consultations and provide requested information;</li>
                <li>to send text messages, place calls and send email in accordance with the consent you have given or as otherwise permitted by law;</li>
                <li>to negotiate, perform and administer Service Agreements and client accounts;</li>
                <li>to operate, maintain and improve the Site and the chat assistant;</li>
                <li>to measure the effectiveness of our advertising;</li>
                <li>to detect, prevent and respond to security incidents, fraud and abuse;</li>
                <li>to maintain records of consent and opt-out requests; and</li>
                <li>to comply with legal obligations and to establish, exercise or defend legal claims.</li>
              </ol>
              <Clause n="3.2">
                We will not use personal information for purposes materially different from those described
                above without providing notice and, where required by law, obtaining your consent.
              </Clause>
            </>
          ),
        },
        {
          id: "legal-basis-sale",
          title: "No Sale of Personal Information",
          body: (
            <Clause n="4.1">
              {C.abbr} does not sell, rent or trade personal information for monetary consideration. Our use of
              advertising attribution data may be considered &quot;sharing&quot; for cross-context behavioral
              advertising under certain state laws; you may opt out as described in Section 10.
            </Clause>
          ),
        },
        {
          id: "sms",
          title: "Mobile Information and Text Messaging",
          body: (
            <>
              <Clause n="5.1">
                If you opt in to our text messaging program, we use your mobile number to deliver the messages
                described in our <Link href={ROUTES.sms}>SMS Terms &amp; Conditions</Link>, through our
                telecommunications and text-messaging service provider
                {NAME_VENDORS ? ` (${V.calling})` : ""}, which acts solely on our behalf and may not use your
                information for any other purpose.
              </Clause>
              <Clause n="5.2">
                <span className={s.highlight}>
                  No mobile information will be shared with third parties or affiliates for marketing or
                  promotional purposes. All of the categories of disclosure described in this Privacy Policy
                  exclude text messaging originator opt-in data and consent; this information will not be shared
                  with any third parties.
                </span>
              </Clause>
              <Clause n="5.3">
                You may opt out at any time by replying STOP, and request assistance by replying HELP. Message
                and data rates may apply.
              </Clause>
            </>
          ),
        },
        {
          id: "disclosure",
          title: "Disclosure of Personal Information",
          body: (
            <>
              <Clause n="6.1">
                Subject to Section 5.2, we disclose personal information only to the following recipients:
              </Clause>
              <ol type="a">
                <li>
                  <strong>Service providers</strong> that process personal information on our behalf under written
                  contracts restricting their use of it, namely providers of telecommunications and text
                  messaging, business email, website form delivery, artificial intelligence services that power
                  our chat assistant, website analytics, customer relationship management and website hosting
                  {NAME_VENDORS
                    ? ` (currently ${V.calling}, ${V.email}, ${V.formEmail}, ${list(V.chatAI)}, ${V.analytics}, ${V.crm} and ${V.hosting})`
                    : ""}
                  ;
                </li>
                <li>
                  <strong>Advertising platforms</strong>, limited to advertising click identifiers and conversion
                  events used to measure campaign performance
                  {NAME_VENDORS && V.adPlatforms.length ? ` (${list(V.adPlatforms)})` : ""};
                </li>
                <li>
                  <strong>Professional advisers</strong>, auditors and insurers bound by duties of confidentiality;
                </li>
                <li>
                  <strong>Governmental authorities and other parties</strong> where we believe in good faith that
                  disclosure is required by law, subpoena or court order, or is necessary to protect the rights,
                  property or safety of {C.abbr}, our clients or others; and
                </li>
                <li>
                  <strong>A successor entity</strong> in connection with a merger, acquisition, financing or sale of
                  assets, subject to the commitments in this Privacy Policy.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: "international",
          title: "Workforce Locations and International Access",
          body: (
            <Clause n="7.1">
              {C.abbr} personnel and contractors who support our operations are located in{" "}
              {list(STAFF_LOCATIONS)}. Personal information may be accessed from those locations. All such
              access is subject to written confidentiality obligations, role-based access controls and the
              safeguards described in Section 9.
            </Clause>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and Similar Technologies",
          body: (
            <Clause n="8.1">
              We use strictly necessary cookies, a first-party attribution cookie (<code>hbs_attribution</code>,
              retained for up to ninety (90) days), and a third-party web analytics service
              {NAME_VENDORS ? ` (${V.analytics})` : ""}. A description of each
              technology and the choices available to you appears in our{" "}
              <Link href={ROUTES.cookies}>Cookie Policy</Link>.
            </Clause>
          ),
        },
        {
          id: "security",
          title: "Data Security",
          body: (
            <>
              <Clause n="9.1">
                We maintain reasonable administrative, technical and physical safeguards designed to protect
                personal information, including encryption in transit, multi-factor authentication, role-based
                access, logging and monitoring, workforce training and vendor due diligence, consistent with
                New York General Business Law § 899-bb.
              </Clause>
              <Clause n="9.2">
                No method of transmission or storage is completely secure. In the event of a breach of security
                affecting your personal information, we will provide notice as required by applicable law,
                including New York General Business Law § 899-aa.
              </Clause>
            </>
          ),
        },
        {
          id: "rights",
          title: "Your Privacy Rights",
          body: (
            <>
              <Clause n="10.1" title="Rights.">
                Depending on your state of residence, you may have the right to: (a) know and access the
                personal information we hold about you; (b) correct inaccurate personal information; (c) delete
                personal information; (d) obtain a portable copy; (e) opt out of the sale or sharing of personal
                information, targeted advertising and profiling; and (f) not receive discriminatory treatment for
                exercising these rights. Residents of California have these rights under the California Consumer
                Privacy Act, as amended, including with respect to personal information collected in a
                business-to-business context. We do not use or disclose sensitive personal information for
                purposes that would give rise to a right to limit.
              </Clause>
              <Clause n="10.2" title="Submitting a Request.">
                You may submit a request by email to{" "}
                <a href={`mailto:${C.emails.privacy}`}>{C.emails.privacy}</a>, by telephone at {C.phones.support}, or
                through the <PrivacyChoicesButton>Your Privacy Choices</PrivacyChoicesButton> link.
              </Clause>
              <Clause n="10.3" title="Verification and Timing.">
                We will verify your request by matching information you provide with information we maintain.
                We will confirm receipt within ten (10) business days and respond within forty-five (45) days,
                which may be extended once by an additional forty-five (45) days with notice to you.
              </Clause>
              <Clause n="10.4" title="Authorized Agents.">
                An authorized agent may submit a request on your behalf with your signed written permission,
                subject to verification of your identity.
              </Clause>
              <Clause n="10.5" title="Appeals.">
                If we decline to act on your request, you may appeal by replying to our decision. We will respond
                to an appeal within the period required by the law of your state. If the appeal is denied, you
                may contact the Attorney General of your state.
              </Clause>
              <Clause n="10.6" title="Global Privacy Control.">
                We treat a Global Privacy Control signal sent by your browser as a valid request to opt out of
                the sale or sharing of personal information for that browser.
              </Clause>
            </>
          ),
        },
        {
          id: "marketing",
          title: "Communication Preferences",
          body: (
            <Clause n="11.1">
              You may stop text messages by replying STOP, stop telephone calls by informing the caller or
              contacting us, and stop marketing email by using the unsubscribe link in any message. Opt-out
              requests are processed within ten (10) business days. We may continue to send communications
              necessary to perform services you have requested. Further detail is set out in our{" "}
              <Link href={ROUTES.communications}>Communications Policy</Link>.
            </Clause>
          ),
        },
        {
          id: "hipaa",
          title: "Protected Health Information",
          body: (
            <>
              <Clause n="12.1">
                The Site is not designed to collect PHI and is not a HIPAA-covered system.
              </Clause>
              <Clause n="12.2">
                When {C.abbr} provides services involving PHI, it does so as a business associate of its client
                covered entities, under a signed business associate agreement and in accordance with the HIPAA
                Privacy, Security and Breach Notification Rules (45 C.F.R. Parts 160 and 164). Our safeguards are
                summarized on our <Link href={ROUTES.hipaa}>HIPAA &amp; Security</Link> page.
              </Clause>
              <Clause n="12.3">
                {C.abbr} does not maintain its own database of patient information. In performing services,
                our personnel work within each client&apos;s practice management, electronic health record and
                clearinghouse systems, and PHI remains in those systems. Any temporary handling of PHI outside
                client systems is limited to what a specific task requires, is permitted only under the
                applicable business associate agreement, and is confined to encrypted, access-controlled systems
                from which it is deleted when the task is complete.
              </Clause>
              <Clause n="12.4">
                Patients seeking access to, or amendment of, their health information should contact their
                healthcare provider, which controls that information.
              </Clause>
            </>
          ),
        },
        {
          id: "retention",
          title: "Retention",
          body: (
            <>
              <Clause n="13.1">
                We retain personal information for no longer than reasonably necessary for the purposes for which
                it was collected, subject to the following periods:
              </Clause>
              <table>
                <thead>
                  <tr>
                    <th>Record</th>
                    <th>Retention period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Inquiries that do not result in an engagement</td><td>24 months after last contact</td></tr>
                  <tr><td>Client contracts and business records</td><td>Term of the relationship plus 7 years</td></tr>
                  <tr><td>Text message and call consent and opt-out records</td><td>5 years after the last communication</td></tr>
                  <tr><td>Call recordings</td><td>12 months, unless subject to a legal hold</td></tr>
                  <tr><td>Chat transcripts</td><td>12 months</td></tr>
                  <tr><td>Attribution cookie (hbs_attribution)</td><td>90 days</td></tr>
                </tbody>
              </table>
              <Clause n="13.2">
                PHI processed on behalf of clients is returned or destroyed as required by the applicable business
                associate agreement.
              </Clause>
            </>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: (
            <Clause n="14.1">
              The Site is intended for business users and is not directed to individuals under sixteen (16)
              years of age. We do not knowingly collect personal information from such individuals and will
              delete any such information of which we become aware.
            </Clause>
          ),
        },
        {
          id: "changes",
          title: "Changes to This Privacy Policy",
          body: (
            <Clause n="15.1">
              We may amend this Privacy Policy by posting a revised version with an updated &quot;Last
              updated&quot; date. Where required by law, we will provide additional notice of material changes.
            </Clause>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              {C.legalName}
              <br />
              Attn: Privacy Officer
              <br />
              {fullAddress()}
              <br />
              <a href={`mailto:${C.emails.privacy}`}>{C.emails.privacy}</a> ·{" "}
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a>
            </p>
          ),
        },
      ]}
    />
  );
}
