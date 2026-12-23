/** Every dental sub-page. Each one lives in its own file in ./pages, named after the page. */
import * as insuranceVerification from "./pages/insurance-verification";
import * as billingAndClaims from "./pages/billing-and-claims";
import * as arAndDenialRecovery from "./pages/ar-and-denial-recovery";
import * as ppoFeeScheduleReview from "./pages/ppo-fee-schedule-review";
import * as callsAndFrontDeskSupport from "./pages/calls-and-front-desk-support";
import * as treatmentPlanFollowUp from "./pages/treatment-plan-follow-up";
import * as soloAndFamilyPractice from "./pages/solo-and-family-practice";
import * as pediatric from "./pages/pediatric";
import * as orthodontics from "./pages/orthodontics";
import * as oralSurgeryAndPerio from "./pages/oral-surgery-and-perio";
import * as multiLocationDso from "./pages/multi-location-dso";

/** Dental service pages, in menu order */
export const servicePages = [insuranceVerification, billingAndClaims, arAndDenialRecovery, ppoFeeScheduleReview, callsAndFrontDeskSupport, treatmentPlanFollowUp];
/** Dental practice-type pages, in menu order */
export const practicePages = [soloAndFamilyPractice, pediatric, orthodontics, oralSurgeryAndPerio, multiLocationDso];
