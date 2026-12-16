/**
 * Which hero instrument each Medical page shows. One per page, none repeated.
 */
import type { ComponentType } from "react";
import { ClaimTracker, DenialTriage, InboxZero, MipsEstimator, NoteToCodes, PayerTracker, TomorrowCheck } from "./services";
import { GlobalPeriod, MaternitySplit, NcsCounter, RenewalWatch, SessionCoder, SiteSplit } from "./specialties";
import { CapacityRace, CoverageWeek, LaunchPlanner, NoFaultClock, OrderCheck, PayerPath, QueueMeters, ReferralLoop, SiteGrid } from "./audiences";

export const instruments: Record<string, ComponentType> = {
  "billing-rcm": ClaimTracker,
  "coding-audits": NoteToCodes,
  "ar-denial-management": DenialTriage,
  credentialing: PayerTracker,
  "prior-authorization": TomorrowCheck,
  mips: MipsEstimator,
  "virtual-medical-assistants": InboxZero,
  psychiatry: SessionCoder,
  orthopedics: GlobalPeriod,
  cardiology: SiteSplit,
  "ob-gyn": MaternitySplit,
  endocrinology: RenewalWatch,
  neurology: NcsCounter,
  "new-practices": LaunchPlanner,
  "small-practices": CoverageWeek,
  "medical-groups": SiteGrid,
  fqhc: PayerPath,
  "article-28-facilities": NoFaultClock,
  "mso-and-billing-companies": CapacityRace,
  "care-coordination": ReferralLoop,
  "labs-and-imaging": OrderCheck,
  payers: QueueMeters,
};
