import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { legalStyles as s } from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import { COMPANY, POLICY_DATES, ROUTES, fullAddress } from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `Terms of Service | ${COMPANY.shortName}`;
const description = `Terms and conditions governing use of ${COMPANY.domain} and related communications.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.terms },
  ...socialMetadata(title, description, ROUTES.terms),
};

const C = COMPANY;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      effective={POLICY_DATES.terms}
      lastUpdated={POLICY_DATES.terms}
      intro={
        <p>
          PLEASE READ THESE TERMS CAREFULLY. SECTION 8 CONTAINS THE TERMS OF OUR TEXT MESSAGING PROGRAM,
          SECTION 9 GOVERNS TELEPHONE COMMUNICATIONS, AND SECTIONS 17 THROUGH 20 LIMIT OUR LIABILITY AND
          CONTAIN A WAIVER OF JURY TRIAL. THIS WEBSITE IS NOT INTENDED TO RECEIVE PROTECTED HEALTH
          INFORMATION.
        </p>
      }
      sections={[
        {
          id: "acceptance",
          title: "Acceptance; Binding Agreement",
          body: (
            <>
              <Clause n="1.1">
                These Terms of Service (these &quot;Terms&quot;) constitute a binding agreement between {C.legalName},{" "}
                {C.entityDescription} with its principal office at {fullAddress()}{" "}
                (&quot;{C.abbr}&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;), and the person accessing the Site and,
                where applicable, the organization on whose behalf that person acts (collectively,
                &quot;you&quot;).
              </Clause>
              <Clause n="1.2">
                By accessing or using the Site, submitting a form, initiating a chat, or opting in to any
                communication described in these Terms, you acknowledge that you have read, understood and
                agree to be bound by these Terms and by the policies incorporated in Section 12. If you do not
                agree, you must not access or use the Site.
              </Clause>
              <Clause n="1.3">
                If you accept these Terms on behalf of an organization, you represent and warrant that you
                have authority to bind that organization.
              </Clause>
            </>
          ),
        },
        {
          id: "definitions",
          title: "Definitions",
          body: (
            <>
              <p>In these Terms:</p>
              <Clause n="2.1">
                &quot;Site&quot; means the website located at {C.domain} and its subdomains, together with all forms,
                calculators, content, downloadable materials and the Chat Assistant made available on it.
              </Clause>
              <Clause n="2.2">
                &quot;Chat Assistant&quot; means the automated, artificial-intelligence-based messaging feature
                available on the Site.
              </Clause>
              <Clause n="2.3">
                &quot;Communications&quot; means text messages (SMS and MMS), telephone calls, voicemail messages
                (including ringless voicemail), and email sent by or on behalf of {C.abbr}.
              </Clause>
              <Clause n="2.4">
                &quot;PHI&quot; has the meaning given to &quot;protected health information&quot; in 45 C.F.R. § 160.103.
              </Clause>
              <Clause n="2.5">
                &quot;Service Agreement&quot; means any master services agreement, statement of work, order form or
                other written agreement signed by you and {C.abbr} for the provision of services.
              </Clause>
              <Clause n="2.6">
                &quot;BAA&quot; means a business associate agreement meeting the requirements of 45 C.F.R.
                §§ 164.308(b), 164.314(a) and 164.504(e).
              </Clause>
            </>
          ),
        },
        {
          id: "eligibility",
          title: "Eligibility; Business Use Only",
          body: (
            <>
              <Clause n="3.1">
                The Site is offered to healthcare practices, healthcare organizations and their owners,
                personnel and authorized representatives, solely for the purpose of evaluating or obtaining
                billing, revenue cycle management and related administrative services. The Site is not
                directed to patients or to consumers acting for personal, family or household purposes.
              </Clause>
              <Clause n="3.2">
                You must be at least eighteen (18) years of age to use the Site.
              </Clause>
            </>
          ),
        },
        {
          id: "service-agreement",
          title: "No Offer of Services; Service Agreement and BAA Control",
          body: (
            <>
              <Clause n="4.1">
                Descriptions of services, pricing, case studies and other materials on the Site are provided
                for informational purposes and do not constitute an offer capable of acceptance. {C.abbr} will
                provide services only under a Service Agreement.
              </Clause>
              <Clause n="4.2">
                Where the services require {C.abbr} to create, receive, maintain or transmit PHI on your behalf,
                the parties will execute a BAA before any PHI is disclosed to {C.abbr}.
              </Clause>
              <Clause n="4.3">
                In the event of any conflict between these Terms and a Service Agreement or BAA, the Service
                Agreement or BAA, as applicable, shall govern with respect to the subject matter of that
                agreement.
              </Clause>
            </>
          ),
        },
        {
          id: "no-phi",
          title: "Prohibition on Submission of PHI",
          body: (
            <>
              <Clause n="5.1">
                The Site, the Chat Assistant and the Communications described in Sections 8 through 10 are not
                designed, configured or contracted to receive PHI. You shall not submit, upload, type, text or
                otherwise transmit PHI through any of them, including patient names, dates of birth, medical
                record numbers, claim or account numbers, insurance identifiers, or clinical information.
              </Clause>
              <Clause n="5.2">
                If PHI is transmitted in breach of Section 5.1, {C.abbr} may delete it upon discovery without
                liability to you and may notify you of the transmission. Nothing in this Section creates a
                business associate relationship with respect to information submitted through the Site.
              </Clause>
            </>
          ),
        },
        {
          id: "no-advice",
          title: "No Professional Advice; No Guarantee of Results",
          body: (
            <>
              <Clause n="6.1">
                Content made available through the Site, including articles, case studies, the Cost &amp; ROI
                Calculator and responses from the Chat Assistant, is general information only. It does not
                constitute legal, regulatory, compliance, tax, accounting, medical or coding advice, and no
                professional relationship is formed by your use of the Site.
              </Clause>
              <Clause n="6.2">
                Calculator outputs, performance statistics and client results are illustrative. Actual results
                depend on factors outside {C.abbr}&apos;s control, including specialty, payer mix, volume,
                documentation quality and payer conduct. {C.abbr} does not guarantee any level of
                reimbursement, collections, denial rate or days in accounts receivable.
              </Clause>
            </>
          ),
        },
        {
          id: "chat",
          title: "Automated Chat Assistant",
          body: (
            <>
              <Clause n="7.1">
                The Chat Assistant is an automated system powered by artificial intelligence and is not a
                human being. Responses may be inaccurate or incomplete and are not statements, commitments or
                representations of {C.abbr}.
              </Clause>
              <Clause n="7.2">
                Chat content is processed by our service providers and retained as described in our{" "}
                <Link href={ROUTES.privacy}>Privacy Policy</Link>. You may request a human representative at
                any time.
              </Clause>
            </>
          ),
        },
        {
          id: "sms",
          title: "Text Messaging Program",
          body: (
            <>
              <Clause n="8.1" title="Consent.">
                By checking the text-message consent box on a Site form, texting START to our number, or giving
                consent orally or in writing to a {C.abbr} representative, you expressly consent to receive
                text messages from {C.legalName} at the mobile number you provide. Consent is not a condition of
                purchasing any goods or services.
              </Clause>
              <Clause n="8.2" title="Program Description.">
                Messages may include responses to your inquiries, appointment and meeting reminders and
                confirmations, scheduling changes, onboarding and service coordination, account notifications,
                and, if you elect to receive them, periodic information about our services.
              </Clause>
              <Clause n="8.3" title="Frequency and Charges.">
                Message frequency varies. Message and data rates may apply according to your wireless plan.
                {" "}{C.abbr} does not charge for text messages.
              </Clause>
              <Clause n="8.4" title="Opt-Out.">
                You may opt out at any time by replying STOP. We also honor QUIT, END, REVOKE, OPT OUT, CANCEL,
                UNSUBSCRIBE and STOPALL. Following an opt-out, you will receive a single message confirming
                the request, after which no further messages will be sent unless you re-enroll by replying
                START.
              </Clause>
              <Clause n="8.5" title="Help.">
                Reply HELP for assistance, call {C.phones.support}, or email {C.emails.general}.
              </Clause>
              <Clause n="8.6" title="Carriers.">
                Wireless carriers are not liable for delayed or undelivered messages.
              </Clause>
              <Clause n="8.7" title="Non-Sharing of Mobile Information.">
                <span className={s.highlight}>
                  {C.abbr} does not sell, rent or share mobile telephone numbers or text messaging opt-in data
                  or consent with third parties or affiliates for their marketing or promotional purposes.
                </span>
              </Clause>
              <Clause n="8.8" title="Additional Terms.">
                Our <Link href={ROUTES.sms}>SMS Terms &amp; Conditions</Link> are incorporated into and form part of
                these Terms.
              </Clause>
            </>
          ),
        },
        {
          id: "calls",
          title: "Telephone Calls, Prerecorded and Artificial Voice Messages",
          body: (
            <>
              <Clause n="9.1" title="Consent.">
                Where you have given prior express written consent, {C.legalName} may place calls and deliver
                voicemail messages to the number you provide, including calls placed using an automatic
                telephone dialing system, an artificial or prerecorded voice, or a voice generated by
                artificial intelligence, for informational and marketing purposes. Consent is not a condition
                of purchase.
              </Clause>
              <Clause n="9.2" title="Recording.">
                Calls may be monitored and recorded for quality assurance, training and recordkeeping. Where a
                call is recorded, you will be informed at the outset of the call.
              </Clause>
              <Clause n="9.3" title="Revocation.">
                You may revoke consent by any method designated in our{" "}
                <Link href={ROUTES.communications}>Communications Policy</Link>, including by informing the
                caller, using an automated opt-out option, replying STOP to a text message, emailing{" "}
                {C.emails.general} or calling {C.phones.support}. Revocations are processed within a
                reasonable time not to exceed ten (10) business days.
              </Clause>
            </>
          ),
        },
        {
          id: "email",
          title: "Electronic Mail",
          body: (
            <Clause n="10.1">
              Commercial email from {C.abbr} identifies {C.abbr} as the sender, includes our postal address and
              contains a functioning unsubscribe mechanism. Unsubscribe requests are honored within ten (10)
              business days. Transactional and relationship messages may continue while you maintain a
              business relationship with {C.abbr}.
            </Clause>
          ),
        },
        {
          id: "electronic",
          title: "Consent to Electronic Records",
          body: (
            <Clause n="11.1">
              You agree that these Terms, notices and other communications may be provided to you
              electronically, and that your electronic acceptance (including by checking a box or clicking a
              button) has the same legal effect as a handwritten signature under the Electronic Signatures in
              Global and National Commerce Act, 15 U.S.C. § 7001 et seq., and New York State Technology Law
              Article 3.
            </Clause>
          ),
        },
        {
          id: "privacy",
          title: "Privacy; Incorporated Policies",
          body: (
            <Clause n="12.1">
              The following are incorporated into these Terms by reference: our{" "}
              <Link href={ROUTES.privacy}>Privacy Policy</Link>, <Link href={ROUTES.cookies}>Cookie Policy</Link>,{" "}
              <Link href={ROUTES.sms}>SMS Terms &amp; Conditions</Link> and{" "}
              <Link href={ROUTES.communications}>Communications Policy</Link>.
            </Clause>
          ),
        },
        {
          id: "acceptable-use",
          title: "Acceptable Use",
          body: (
            <>
              <Clause n="13.1">You shall not, and shall not permit any person to:</Clause>
              <ol type="a">
                <li>submit false or misleading information, or the contact details of another person without authority;</li>
                <li>submit PHI in breach of Section 5;</li>
                <li>probe, scan or test the vulnerability of the Site, or circumvent any security or authentication measure;</li>
                <li>introduce malicious code or impose an unreasonable load on the Site&apos;s infrastructure;</li>
                <li>scrape, harvest or systematically extract data from the Site;</li>
                <li>attempt to induce the Chat Assistant to disclose confidential information or generate unlawful content; or</li>
                <li>use the Site in violation of any applicable law or regulation.</li>
              </ol>
            </>
          ),
        },
        {
          id: "ip",
          title: "Intellectual Property",
          body: (
            <Clause n="14.1">
              The Site and all content, trademarks, logos and materials on it are owned by {C.abbr} or its
              licensors and are protected by intellectual property laws. Subject to these Terms, you are granted
              a limited, revocable, non-exclusive, non-transferable license to access and view the Site for your
              internal business evaluation. All other rights are reserved.
            </Clause>
          ),
        },
        {
          id: "third-party",
          title: "Third-Party Sites and Services",
          body: (
            <Clause n="15.1">
              The Site may contain links to, or integrations with, websites and services operated by third
              parties. {C.abbr} does not control and is not responsible for their content, availability or
              privacy practices.
            </Clause>
          ),
        },
        {
          id: "security",
          title: "Security; Vulnerability Reporting",
          body: (
            <Clause n="16.1">
              {C.abbr} maintains administrative, technical and physical safeguards appropriate to the Site.
              No method of transmission or storage is entirely secure, and {C.abbr} cannot guarantee absolute
              security. Suspected vulnerabilities should be reported to{" "}
              <a href={`mailto:${C.emails.security}`}>{C.emails.security}</a>.
            </Clause>
          ),
        },
        {
          id: "disclaimers",
          title: "Disclaimer of Warranties",
          body: (
            <p className={s.caps}>
              <strong>17.1</strong> The Site is provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the
              maximum extent permitted by applicable law, {C.abbr} disclaims all warranties, whether express,
              implied or statutory, including any implied warranties of merchantability, fitness for a
              particular purpose, title and non-infringement, and any warranty that the Site will be
              uninterrupted, error-free or free of harmful components. This Section 17 does not limit any
              warranty expressly set out in a Service Agreement.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Limitation of Liability",
          body: (
            <>
              <p className={s.caps}>
                <strong>18.1</strong> To the maximum extent permitted by applicable law, in no event shall {C.abbr},
                its members, managers, employees or agents be liable for any indirect, incidental, special,
                consequential, exemplary or punitive damages, or for any loss of profits, revenue, data or
                goodwill, arising out of or relating to the Site or these Terms, however caused and under any
                theory of liability, even if advised of the possibility of such damages.
              </p>
              <p className={s.caps}>
                <strong>18.2</strong> {C.abbr}&apos;s aggregate liability arising out of or relating to the Site or
                these Terms shall not exceed one hundred United States dollars (US$100).
              </p>
              <Clause n="18.3">
                Sections 18.1 and 18.2 do not apply to services rendered under a Service Agreement or BAA, which
                are governed exclusively by the liability terms of those agreements, or to any liability that
                cannot be excluded or limited under applicable law.
              </Clause>
            </>
          ),
        },
        {
          id: "indemnity",
          title: "Indemnification",
          body: (
            <Clause n="19.1">
              You shall defend, indemnify and hold harmless {C.abbr} and its members, managers, employees and
              agents from and against any third-party claim, and all resulting losses, liabilities, damages,
              costs and expenses (including reasonable attorneys&apos; fees), arising out of your breach of these
              Terms, your misuse of the Site, or your submission of information you were not authorized to
              provide.
            </Clause>
          ),
        },
        {
          id: "law",
          title: "Governing Law; Venue; Waiver of Jury Trial",
          body: (
            <>
              <Clause n="20.1">
                These Terms and any dispute arising out of or relating to them or the Site shall be governed by
                the laws of the State of New York, without regard to its conflict-of-laws principles.
              </Clause>
              <Clause n="20.2">
                Each party irrevocably submits to the exclusive jurisdiction of the state courts located in{" "}
                {C.governingCounty}, New York, and the United States District Court for the{" "}
                {C.governingFederalDistrict}, and waives any objection to venue in those courts.
              </Clause>
              <p className={s.caps}>
                <strong>20.3</strong> To the extent permitted by law, each party knowingly and voluntarily waives
                any right to a trial by jury in any proceeding arising out of or relating to these Terms or the
                Site.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Modifications",
          body: (
            <Clause n="21.1">
              {C.abbr} may amend these Terms from time to time by posting the amended version on the Site with a
              revised &quot;Last updated&quot; date. Where required by law or carrier rules, material changes to the
              text messaging program will also be communicated by text message or email. Your continued use of
              the Site after the posting of amended Terms constitutes acceptance of them. Amendments do not apply
              retroactively to disputes arising before the amendment.
            </Clause>
          ),
        },
        {
          id: "termination",
          title: "Suspension and Termination of Access",
          body: (
            <Clause n="22.1">
              {C.abbr} may suspend or terminate your access to the Site, in whole or in part, at any time and
              without notice if it reasonably believes you have breached these Terms or that your use presents
              a security, legal or reputational risk.
            </Clause>
          ),
        },
        {
          id: "general",
          title: "General Provisions",
          body: (
            <>
              <Clause n="23.1" title="Entire Agreement.">
                These Terms, together with the incorporated policies, constitute the entire agreement between
                you and {C.abbr} regarding the Site, and supersede all prior understandings regarding that
                subject matter. They do not supersede any Service Agreement or BAA.
              </Clause>
              <Clause n="23.2" title="Severability.">
                If any provision is held invalid or unenforceable, it shall be enforced to the maximum extent
                permissible and the remaining provisions shall remain in full force and effect.
              </Clause>
              <Clause n="23.3" title="No Waiver.">
                No failure or delay in exercising any right operates as a waiver of that right.
              </Clause>
              <Clause n="23.4" title="Assignment.">
                You may not assign or transfer these Terms without {C.abbr}&apos;s prior written consent. {C.abbr} may
                assign these Terms in connection with a merger, acquisition or sale of all or substantially all
                of its assets.
              </Clause>
              <Clause n="23.5" title="Force Majeure.">
                {C.abbr} shall not be liable for any delay or failure caused by events beyond its reasonable
                control.
              </Clause>
              <Clause n="23.6" title="Notices.">
                Notices to {C.abbr} must be sent in writing to the address in Section 24, with a copy by email to{" "}
                {C.emails.general}.
              </Clause>
              <Clause n="23.7" title="Survival.">
                Sections 5, 6, 14 and 17 through 23 survive any termination of your access to the Site.
              </Clause>
              <Clause n="23.8" title="Interpretation.">
                Headings are for convenience only. The words &quot;including&quot; and &quot;include&quot; mean
                &quot;including without limitation.&quot;
              </Clause>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              {C.legalName}
              <br />
              Attn: Legal
              <br />
              {fullAddress()}
              <br />
              <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a> ·{" "}
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a>
            </p>
          ),
        },
      ]}
    />
  );
}
