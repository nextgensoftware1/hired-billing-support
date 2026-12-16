/** Every medical sub-page. Each one lives in its own file in ./pages, named after the page. */
import * as medicalBillingAndRcm from "./pages/medical-billing-and-rcm";
import * as medicalCodingAndAudits from "./pages/medical-coding-and-audits";
import * as arAndDenialManagement from "./pages/ar-and-denial-management";
import * as credentialingAndPayerEnrollment from "./pages/credentialing-and-payer-enrollment";
import * as priorAuthorizationAndEligibility from "./pages/prior-authorization-and-eligibility";
import * as mipsReporting from "./pages/mips-reporting";
import * as virtualMedicalAssistants from "./pages/virtual-medical-assistants";
import * as psychiatryAndBehavioralHealth from "./pages/psychiatry-and-behavioral-health";
import * as orthopedics from "./pages/orthopedics";
import * as cardiology from "./pages/cardiology";
import * as obGyn from "./pages/ob-gyn";
import * as endocrinology from "./pages/endocrinology";
import * as neurology from "./pages/neurology";
import * as newMedicalPractices from "./pages/new-medical-practices";
import * as smallMedicalPractices from "./pages/small-medical-practices";
import * as medicalGroupsAndMultiLocation from "./pages/medical-groups-and-multi-location";
import * as fqhcAndCommunityHealthCenters from "./pages/fqhc-and-community-health-centers";
import * as article28Facilities from "./pages/article-28-facilities";
import * as msoAndBillingCompanies from "./pages/mso-and-billing-companies";
import * as careCoordinationAndValueBasedCare from "./pages/care-coordination-and-value-based-care";
import * as labsAndImagingCenters from "./pages/labs-and-imaging-centers";
import * as healthPlansAndPayers from "./pages/health-plans-and-payers";

/** What we do: the roles our team fills, in menu order */
export const medicalServicePages = [medicalBillingAndRcm, medicalCodingAndAudits, arAndDenialManagement, credentialingAndPayerEnrollment, priorAuthorizationAndEligibility, mipsReporting, virtualMedicalAssistants];

/** Specialties, in menu order */
export const medicalSpecialtyPages = [psychiatryAndBehavioralHealth, orthopedics, cardiology, obGyn, endocrinology, neurology];

/** Practice types, in menu order */
export const medicalPracticePages = [newMedicalPractices, smallMedicalPractices, medicalGroupsAndMultiLocation, fqhcAndCommunityHealthCenters, article28Facilities];

/** Organizations, in menu order */
export const medicalOrganizationPages = [msoAndBillingCompanies, careCoordinationAndValueBasedCare, labsAndImagingCenters, healthPlansAndPayers];


export const allMedicalPages = [
  ...medicalServicePages,
  ...medicalSpecialtyPages,
  ...medicalPracticePages,
  ...medicalOrganizationPages,
].map((module) => module.page);

export const getMedicalPage = (slug: string) =>
  allMedicalPages.find((page) => page.slug === slug);
