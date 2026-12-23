import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import { COMPANY, POLICY_DATES, ROUTES } from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `Communications Policy | ${COMPANY.shortName}`;
const description = `How ${COMPANY.legalName} contacts business prospects and clients by phone, text, voicemail, email and other channels, and how to opt out.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.communications },
  ...socialMetadata(title, description, ROUTES.communications),
};

const C = COMPANY;

const CHANNELS: [string, string, string, string][] = [
  ["Telephone calls (live representative)", "Responses to inquiries, scheduling, client service and business outreach", "Your inquiry, an existing business relationship, or a business number not listed on a Do Not Call registry", "Inform the representative; your number is added to our internal do-not-call list"],
  ["Calls using automated dialing, prerecorded or artificial/AI voice", "Reminders and, where you have agreed, marketing", "Your prior express written consent", "Use the automated opt-out option, inform us, or contact us"],
  ["Voicemail, including ringless voicemail", "Follow-up and reminders", "The same consent required for calls", "As for calls"],
  ["Text messages (SMS/MMS)", "As described in our SMS Terms & Conditions", "Your text message opt-in", "Reply STOP"],
  ["Email", "Inquiry responses, service updates and newsletters", "Your inquiry or business relationship; newsletter opt-in", "Unsubscribe link; processed within 10 business days"],
  ["Website chat (AI assistant and staff)", "Only when you begin a chat", "Your initiation of the chat", "End the chat"],
  ["Video conferencing", "Scheduled consultations and client meetings", "Your acceptance of the meeting", "Decline or cancel"],
  ["LinkedIn and other professional networks", "Professional networking and responses", "Your public business profile or connection", "Ask us to stop, or disconnect"],
  ["WhatsApp or other messaging applications", "Only at your request", "Your express request", "Inform us or block"],
  ["Postal mail", "Contracts, invoices and business correspondence", "Your business address", "Contact us"],
  ["Facsimile", "Documents you request only; never advertisements", "Your request", "Contact us"],
];

export default function CommunicationsPolicyPage() {
  return (
    <LegalPage
      title="Outreach & Communications Policy"
      lastUpdated={POLICY_DATES.communications}
      intro={
        <p>
          {C.legalName} contacts business prospects and clients only through the channels listed below, only
          as permitted by law, and only within the scope of the consent you have given or the business
          relationship we have with you. {C.abbr} does not purchase or rent contact lists for text messaging or
          automated calling, and does not share your consent with any other party.
        </p>
      }
      sections={[
        {
          id: "channels",
          title: "Channels We Use",
          body: (
            <table>
              <thead>
                <tr>
                  <th>Channel</th>
                  <th>Purpose</th>
                  <th>Basis for contact</th>
                  <th>How to stop</th>
                </tr>
              </thead>
              <tbody>
                {CHANNELS.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ),
        },
        {
          id: "consent",
          title: "Consent",
          body: (
            <Clause n="2.1">
              Calls placed using an automatic telephone dialing system or an artificial, prerecorded or
              AI-generated voice, ringless voicemail messages and text messages are sent only with the consent
              required by the Telephone Consumer Protection Act, 47 U.S.C. § 227, the rules of the Federal
              Communications Commission at 47 C.F.R. § 64.1200, and applicable state law. Consent obtained by{" "}
              {C.abbr} authorizes communications from {C.legalName} only.
            </Clause>
          ),
        },
        {
          id: "revocation",
          title: "Revocation of Consent",
          body: (
            <>
              <Clause n="3.1">
                You may revoke consent by replying STOP (or QUIT, END, REVOKE, OPT OUT, CANCEL or UNSUBSCRIBE) to
                a text message, by using the automated opt-out option offered during a prerecorded or
                artificial-voice call, by informing a {C.abbr} representative, by emailing{" "}
                <a href={`mailto:${C.emails.general}`}>{C.emails.general}</a>, or by calling {C.phones.support}.
              </Clause>
              <Clause n="3.2">
                A revocation made in response to a marketing communication applies to all marketing calls and
                text messages. A revocation made in response to an informational communication applies to that
                category of informational communication.
              </Clause>
              <Clause n="3.3">
                Revocations are honored within a reasonable time not to exceed ten (10) business days, and
                text message opt-outs are ordinarily processed immediately.
              </Clause>
            </>
          ),
        },
        {
          id: "dnc",
          title: "Do Not Call Compliance",
          body: (
            <Clause n="4.1">
              {C.abbr} maintains an internal do-not-call list and written procedures for its use, trains
              personnel on those procedures, and, before placing telemarketing calls to numbers that may be
              residential or wireless, consults the National Do Not Call Registry and applicable state registries.
              Every call identifies {C.legalName} and provides a telephone number at which {C.abbr} may be reached.
            </Clause>
          ),
        },
        {
          id: "hours",
          title: "Calling and Messaging Hours",
          body: (
            <Clause n="5.1">
              Calls and text messages are placed between {C.contactHours} in the recipient&apos;s local time.
              Where state law imposes stricter time, day or frequency limits, {C.abbr} applies the stricter limit.
            </Clause>
          ),
        },
        {
          id: "caller-id",
          title: "Caller Identification",
          body: (
            <Clause n="6.1">
              {C.abbr} transmits accurate caller identification information, including a number capable of
              receiving return calls, and does not alter or spoof caller identification.
            </Clause>
          ),
        },
        {
          id: "recording",
          title: "Call Recording",
          body: (
            <Clause n="7.1">
              Where a call is recorded, {C.abbr} discloses the recording at the outset of the call so that the
              consent of all parties is obtained where required by law.
            </Clause>
          ),
        },
        {
          id: "ai",
          title: "Automated and Artificial Intelligence Tools",
          body: (
            <Clause n="8.1">
              Any automated chat assistant or artificial or AI-generated voice used by {C.abbr} is identified as
              automated at the beginning of the interaction.
            </Clause>
          ),
        },
        {
          id: "email",
          title: "Email",
          body: (
            <Clause n="9.1">
              Commercial email from {C.abbr} complies with the CAN-SPAM Act, 15 U.S.C. § 7701 et seq., including
              accurate header and subject line information, identification of {C.abbr} as sender, a valid postal
              address and a functioning unsubscribe mechanism.
            </Clause>
          ),
        },
        {
          id: "phi",
          title: "Protected Health Information",
          body: (
            <Clause n="10.1">
              {C.abbr} does not transmit protected health information through unsecured channels. PHI is
              exchanged only under a business associate agreement and through systems maintained in accordance
              with the HIPAA Security Rule.
            </Clause>
          ),
        },
        {
          id: "records",
          title: "Records",
          body: (
            <Clause n="11.1">
              {C.abbr} retains records of consent and revocation for not less than five (5) years from the date of
              the last communication.
            </Clause>
          ),
        },
        {
          id: "patients",
          title: "Communications with Patients on Behalf of Clients",
          body: (
            <Clause n="12.1">
              Where a client practice engages {C.abbr} to communicate with its patients, including recall and
              appointment reminders, {C.abbr} acts as the practice&apos;s business associate. Such communications
              are made under a business associate agreement, in the practice&apos;s name, on the basis of the
              practice&apos;s patient consent and registered messaging program, and are limited to the minimum
              necessary information. Patients may opt out by replying STOP or by contacting their practice.
            </Clause>
          ),
        },
        {
          id: "related",
          title: "Related Terms",
          body: (
            <Clause n="13.1">
              This policy should be read with our <Link href={ROUTES.sms}>SMS Terms &amp; Conditions</Link>,{" "}
              <Link href={ROUTES.privacy}>Privacy Policy</Link> and <Link href={ROUTES.terms}>Terms of Service</Link>.
            </Clause>
          ),
        },
      ]}
    />
  );
}
