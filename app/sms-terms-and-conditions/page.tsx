import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { legalStyles as s } from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import { COMPANY, POLICY_DATES, ROUTES, abs, fullAddress } from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `SMS Terms & Conditions | ${COMPANY.shortName}`;
const description = `Terms of the ${COMPANY.legalName} text messaging program, including opt-out (STOP) and help (HELP) instructions.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.sms },
  ...socialMetadata(title, description, ROUTES.sms),
};

const C = COMPANY;

export default function SmsTermsPage() {
  return (
    <LegalPage
      title="SMS Terms & Conditions"
      lastUpdated={POLICY_DATES.sms}
      intro={
        <p>
          <strong>Summary:</strong> {C.legalName} sends text messages only to business contacts who opt in.
          Message frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> to opt out,{" "}
          <strong>HELP</strong> for help. Consent is not a condition of purchase.
        </p>
      }
      showToc={false}
      sections={[
        {
          id: "program",
          title: "Program",
          body: (
            <Clause n="1.1">
              The {C.shortName} text messaging program (the &quot;Program&quot;) is operated by {C.legalName}{" "}
              (&quot;{C.abbr}&quot;). The Program sends messages to healthcare practice owners, physicians,
              dentists, practice managers and other authorized representatives of healthcare organizations who
              have opted in. The Program does not send messages to patients.
            </Clause>
          ),
        },
        {
          id: "opt-in",
          title: "How You Opt In",
          body: (
            <Clause n="2.1">
              You enroll in the Program by (a) checking the text message consent box on a form on our website,
              including <Link href={ROUTES.contact}>{abs(ROUTES.contact)}</Link>; (b) texting START to{" "}
              {C.smsNumber}; or (c) giving oral or written consent to a {C.abbr} representative, which we record.
              Consent is optional and is not a condition of purchasing any goods or services.
            </Clause>
          ),
        },
        {
          id: "types",
          title: "Types of Messages",
          body: (
            <>
              <Clause n="3.1">Program messages may include:</Clause>
              <ol type="a">
                <li>meeting and consultation reminders, confirmations and scheduling changes;</li>
                <li>responses to your inquiries and business follow-up;</li>
                <li>onboarding, service coordination and operational updates;</li>
                <li>account notifications, such as report availability and invoice reminders; and</li>
                <li>periodic information about {C.abbr} services, if you have agreed to receive it.</li>
              </ol>
            </>
          ),
        },
        {
          id: "frequency",
          title: "Message Frequency",
          body: (
            <Clause n="4.1">
              Message frequency varies based on your interactions with {C.abbr} and the status of your account.
            </Clause>
          ),
        },
        {
          id: "cost",
          title: "Message and Data Rates",
          body: (
            <Clause n="5.1">
              Message and data rates may apply according to your wireless carrier and plan. {C.abbr} does not
              charge for Program messages.
            </Clause>
          ),
        },
        {
          id: "opt-out",
          title: "Opt-Out",
          body: (
            <>
              <Clause n="6.1">
                You may cancel at any time by replying <strong>STOP</strong> to any message. We also honor QUIT,
                END, REVOKE, OPT OUT, CANCEL, UNSUBSCRIBE and STOPALL.
              </Clause>
              <Clause n="6.2">
                After you opt out, you will receive one message confirming your request and no further Program
                messages unless you re-enroll by replying <strong>START</strong>.
              </Clause>
              <Clause n="6.3">
                An opt-out sent in reply to a marketing message applies to all marketing messages. An opt-out
                sent in reply to an informational message applies to that category of informational message.
                Reply STOPALL to stop all Program messages.
              </Clause>
            </>
          ),
        },
        {
          id: "help",
          title: "Help",
          body: (
            <Clause n="7.1">
              Reply <strong>HELP</strong> to any message, call{" "}
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a>, or email{" "}
              <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a>.
            </Clause>
          ),
        },
        {
          id: "hours",
          title: "Sending Hours",
          body: (
            <Clause n="8.1">
              Non-urgent messages are sent between {C.contactHours} in the recipient&apos;s local time, unless you
              request otherwise.
            </Clause>
          ),
        },
        {
          id: "no-phi",
          title: "No Patient Information",
          body: (
            <Clause n="9.1">
              Do not send patient names, dates of birth, claim numbers or other protected health information by
              text message. {C.abbr} will not send protected health information through the Program.
            </Clause>
          ),
        },
        {
          id: "carriers",
          title: "Carriers",
          body: (
            <Clause n="10.1">
              The Program is available on major U.S. wireless carriers. Carriers are not liable for delayed or
              undelivered messages.
            </Clause>
          ),
        },
        {
          id: "number-change",
          title: "Change of Number",
          body: (
            <Clause n="11.1">
              If you change or deactivate your mobile number, you agree to reply STOP from that number or notify
              us beforehand so that messages are not delivered to the number&apos;s next subscriber.
            </Clause>
          ),
        },
        {
          id: "privacy",
          title: "Privacy",
          body: (
            <>
              <Clause n="12.1">
                <span className={s.highlight}>
                  {C.abbr} does not sell or share mobile telephone numbers or text messaging opt-in data or
                  consent with third parties or affiliates for their marketing or promotional purposes. Text
                  messaging originator opt-in data and consent will not be shared with any third parties.
                </span>
              </Clause>
              <Clause n="12.2">
                Our handling of personal information is described in our{" "}
                <Link href={ROUTES.privacy}>Privacy Policy</Link> ({abs(ROUTES.privacy)}).
              </Clause>
            </>
          ),
        },
        {
          id: "terms",
          title: "Terms of Service",
          body: (
            <Clause n="13.1">
              These SMS Terms &amp; Conditions form part of, and are governed by, our{" "}
              <Link href={ROUTES.terms}>Terms of Service</Link> ({abs(ROUTES.terms)}).
            </Clause>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              {C.legalName}, {fullAddress()}
              <br />
              <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a> ·{" "}
              <a href={`tel:${C.phones.supportTel}`}>{C.phones.support}</a> ·{" "}
              <a href={C.website}>{C.website.replace("https://", "")}</a>
            </p>
          ),
        },
      ]}
    />
  );
}
