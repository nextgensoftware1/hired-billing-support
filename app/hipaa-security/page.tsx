import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import Clause from "@/components/legal/Clause";
import {
  COMPANY,
  HAS_SOC2_REPORT,
  INCIDENT_NOTICE_BUSINESS_DAYS,
  POLICY_DATES,
  ROUTES,
  STAFF_LOCATIONS,
} from "@/config/company";
import { socialMetadata } from "@/lib/site";

const title = `HIPAA & Data Security | ${COMPANY.shortName}`;
const description = `How ${COMPANY.legalName} safeguards protected health information as a HIPAA business associate.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.hipaa },
  ...socialMetadata(title, description, ROUTES.hipaa),
};

const C = COMPANY;
const list = (a: string[]) =>
  a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;

export default function HipaaSecurityPage() {
  return (
    <LegalPage
      title="HIPAA & Data Security"
      lastUpdated={POLICY_DATES.hipaa}
      intro={
        <p>
          {C.legalName} supports healthcare practices as a HIPAA business associate. This page summarizes the
          safeguards we apply to protected health information (&quot;PHI&quot;). Contractual commitments are set
          out in each client&apos;s Business Associate Agreement and Service Agreement, which govern in the event
          of any inconsistency with this summary.
        </p>
      }
      sections={[
        {
          id: "baa",
          title: "Business Associate Agreement",
          body: (
            <Clause n="1.1">
              {C.abbr} executes a Business Associate Agreement meeting the requirements of 45 C.F.R. § 164.504(e)
              with each client before it accesses, receives, maintains or transmits any PHI. We will review a
              client&apos;s own form of agreement or provide ours on request.
            </Clause>
          ),
        },
        {
          id: "access",
          title: "Minimum Necessary Access",
          body: (
            <Clause n="2.1">
              Our personnel access client practice management, EHR and clearinghouse systems through named
              accounts protected by multi-factor authentication, provisioned by and revocable by the client. Access
              is limited to the minimum necessary to perform the engaged services. PHI is not stored on personal
              devices.
            </Clause>
          ),
        },
        {
          id: "subcontractors",
          title: "Subcontractors",
          body: (
            <Clause n="3.1">
              Each subcontractor that may create, receive, maintain or transmit PHI on {C.abbr}&apos;s behalf
              executes a business associate agreement with {C.abbr} containing restrictions no less stringent than
              those in our agreements with clients, as required by 45 C.F.R. § 164.502(e).
            </Clause>
          ),
        },
        {
          id: "workforce",
          title: "Workforce",
          body: (
            <Clause n="4.1">
              Personnel execute confidentiality agreements and complete HIPAA privacy and security training upon
              hire and annually thereafter. Access is revoked within twenty-four (24) hours of a change in role or
              separation.
            </Clause>
          ),
        },
        {
          id: "location",
          title: "Location of Personnel",
          body: (
            <Clause n="5.1">
              {C.abbr} personnel are located in {list(STAFF_LOCATIONS)}. Clients whose payer, Medicare Advantage,
              Medicaid or other contracts restrict access to PHI from outside the United States should inform us
              before onboarding, and we will staff the engagement accordingly.
            </Clause>
          ),
        },
        {
          id: "technical",
          title: "Technical Safeguards",
          body: (
            <Clause n="6.1">
              {C.abbr} maintains encryption of data in transit and at rest, multi-factor authentication, endpoint
              protection and device management, centralized logging, email security controls and routine backups
              with periodic restoration testing.
              {HAS_SOC2_REPORT
                ? " A SOC 2 report is available to clients and prospective clients under a non-disclosure agreement."
                : " Our controls are mapped to the AICPA SOC 2 Trust Services Criteria; this is not a SOC 2 attestation."}
            </Clause>
          ),
        },
        {
          id: "risk",
          title: "Risk Analysis",
          body: (
            <Clause n="7.1">
              {C.abbr} conducts a security risk analysis under 45 C.F.R. § 164.308(a)(1) at least annually and
              upon material changes to its environment, and tracks identified risks through remediation.
            </Clause>
          ),
        },
        {
          id: "incidents",
          title: "Security Incidents and Breach Notification",
          body: (
            <Clause n="8.1">
              {C.abbr} maintains a written incident response plan. We notify affected clients of security incidents
              involving their PHI within {INCIDENT_NOTICE_BUSINESS_DAYS} business days of discovery, and of any
              breach of unsecured PHI without unreasonable delay and in no case later than the period required by
              45 C.F.R. § 164.410, so that clients can meet their own notification obligations.
            </Clause>
          ),
        },
        {
          id: "website",
          title: "This Website",
          body: (
            <Clause n="9.1">
              This website is intended for business inquiries only. It does not collect PHI and is not part of the
              systems {C.abbr} uses to process PHI.
            </Clause>
          ),
        },
        {
          id: "contact",
          title: "Security Inquiries",
          body: (
            <Clause n="10.1">
              To request our security overview or Business Associate Agreement, or to report a suspected
              vulnerability, contact <a href={`mailto:${C.emails.security}`}>{C.emails.security}</a>.
            </Clause>
          ),
        },
      ]}
    />
  );
}
