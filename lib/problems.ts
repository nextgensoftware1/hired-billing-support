// "Everyday problems, practical fixes" on the homepage.
// Each practice type has its OWN six problems: no card appears under two tabs,
// and each uses the words that practice type searches for.

export type Audience = 'dental' | 'medical' | 'growth';

export type Problem = {
  slug: string;
  audience: Audience;
  title: string;
  short: string;
  why: string;
  fix: { title: string; body: string }[];
};

export const audienceTabs: { key: Audience; label: string; intro: string }[] = [
  { key: 'dental', label: 'Dental practices', intro: 'Dental insurance, claims and hygiene scheduling problems dental offices face every day.' },
  { key: 'medical', label: 'Medical practices', intro: 'Prior authorization, coding and claim follow-up problems that slow down medical practices.' },
  { key: 'growth', label: 'Growing practices', intro: 'What breaks when a practice opens, adds providers or adds locations.' },
];

export const problems: Problem[] = [
  // ---------------- Dental practices ----------------
  {
    slug: 'incomplete-dental-insurance-breakdowns', audience: 'dental',
    title: 'Incomplete dental insurance breakdowns',
    short: 'Eligibility is confirmed, but frequency limits, waiting periods and missing-tooth clauses are not, so patients get bills they did not expect.',
    why: 'A quick eligibility check only says the plan is active. The details that decide what is covered, such as annual maximum used, frequencies for cleanings and X-rays, downgrades and waiting periods, take a portal search or a call that a busy front desk skips.',
    fix: [
      { title: 'Full breakdown before every visit', body: 'Our team records maximums, deductibles, coverage by category, frequencies, downgrades and waiting periods for each patient.' },
      { title: 'Estimates patients can trust', body: 'Breakdowns feed accurate patient portion estimates, so treatment is presented with real numbers.' },
      { title: 'Notes saved in your software', body: 'Benefits are written into your practice management system, so the whole team can see them.' },
      { title: 'Rechecked when plans change', body: 'Coverage is verified again before major treatment and at the start of each benefit year.' },
    ],
  },
  {
    slug: 'dental-claims-missing-narratives-xrays', audience: 'dental',
    title: 'Dental claims held for narratives or X-rays',
    short: 'Crowns, scaling and root planing, and implants come back asking for radiographs, perio charts or a narrative, and payment waits for weeks.',
    why: 'Payers review major dental procedures before paying and need proof of medical necessity. Clinical notes are written for the chart, not the reviewer, and attachments are often missing or sent separately from the claim.',
    fix: [
      { title: 'Attachments mapped by CDT code', body: 'Each payer’s requirements are matched to the procedure, so radiographs, perio charts and photos go out with the first submission.' },
      { title: 'Payer-ready narratives', body: 'Narratives state the findings and why the treatment was needed, drafted from your provider’s notes.' },
      { title: 'Electronic attachments, linked', body: 'Images are attached to the electronic claim itself, not mailed separately.' },
      { title: 'Follow-up until paid', body: 'Claims pending review are tracked and requests for more information are answered quickly.' },
    ],
  },
  {
    slug: 'dental-hygiene-recall-list', audience: 'dental',
    title: 'A hygiene recall list nobody works',
    short: 'Patients overdue for cleanings never get a call, so the hygiene schedule thins out and restorative treatment goes undiagnosed.',
    why: 'Recall calls get pushed aside when phones are busy and patients are in the chair. The overdue list grows each week, and patients who miss hygiene visits stop receiving recommended treatment.',
    fix: [
      { title: 'Daily recall outreach', body: 'Overdue patients are called, texted and emailed every day, longest-overdue first.' },
      { title: 'Next visit booked at checkout', body: 'Every hygiene patient leaves with their next appointment on the calendar.' },
      { title: 'Unscheduled treatment followed up', body: 'Patients with diagnosed but unscheduled treatment are contacted to book it.' },
      { title: 'Results you can see', body: 'You see how many patients were reached and how many were booked.' },
    ],
  },
  {
    slug: 'dental-pre-treatment-estimates-delayed', audience: 'dental',
    title: 'Slow pre-treatment estimates hold up case acceptance',
    short: 'Patients want to know their cost for crowns, implants or orthodontics before saying yes, and the estimate takes weeks to come back.',
    why: 'Pre-treatment estimates are sent late, sent without the attachments the payer needs, or never followed up. Meanwhile the patient’s decision cools and the treatment slot stays empty.',
    fix: [
      { title: 'Sent the day treatment is planned', body: 'Pre-treatment estimates go out with the correct codes and attachments as soon as the plan is presented.' },
      { title: 'Chased until answered', body: 'Each estimate is tracked with the payer until a response comes back.' },
      { title: 'Patient told right away', body: 'Your team gets the result in a clear format to call the patient and schedule.' },
      { title: 'Patient portion ready', body: 'The patient’s share is ready for your team to discuss when they call.' },
    ],
  },
  {
    slug: 'dental-ppo-underpayments', audience: 'dental',
    title: 'Dental PPO payments below your contracted fees',
    short: 'Payments are posted as received, and nobody checks them against your PPO fee schedules, so underpayments are written off quietly.',
    why: 'Fee schedules differ for every PPO and change over time. When payment posting is rushed, short-paid and incorrectly downgraded procedures are adjusted off instead of being questioned.',
    fix: [
      { title: 'Fee schedules loaded', body: 'Your contracted fees are kept current in your software for each PPO.' },
      { title: 'Every payment checked', body: 'Payments are compared with the contracted fee as they are posted.' },
      { title: 'Underpayments disputed', body: 'Short-pays and incorrect downgrades are sent back to the payer with the contract terms.' },
      { title: 'Patterns reported', body: 'You see which payers underpay most often, so you can act on it.' },
    ],
  },
  {
    slug: 'dental-frequency-limitation-denials', audience: 'dental',
    title: 'Denials for frequency limits on cleanings and X-rays',
    short: 'Prophylaxis, fluoride, bitewings and periodic exams are denied because the patient had them too recently under their plan.',
    why: 'Each dental plan limits how often routine services are covered, and the limits differ from plan to plan. Without a frequency check before the visit, the service is done and the claim is denied.',
    fix: [
      { title: 'Frequencies checked ahead', body: 'Each patient’s history and plan limits are checked before routine visits.' },
      { title: 'Schedule adjusted in time', body: 'Visits that would fall inside a limit are flagged so the date or service can change.' },
      { title: 'Patient told upfront', body: 'If a service will not be covered, the patient knows the cost before it is done.' },
      { title: 'Correct codes on the claim', body: 'Claims go out with the right codes for what was actually performed.' },
    ],
  },

  // ---------------- Medical practices ----------------
  {
    slug: 'medical-prior-authorization-denials', audience: 'medical',
    title: 'Medical claims denied for missing prior authorization',
    short: 'Imaging, procedures and specialty medications are performed, then the claim is denied because the authorization was missing, expired or for the wrong code.',
    why: 'Prior authorization rules vary by payer, plan and CPT code, and they change often. When no one owns the job of checking each upcoming visit, requests are missed, sent late or approved for different codes than what is billed.',
    fix: [
      { title: 'Schedule screened in advance', body: 'Upcoming appointments are reviewed days ahead and every visit that needs an authorization is flagged.' },
      { title: 'Requests submitted and tracked', body: 'Requests go in with the clinical documentation the payer needs and are tracked to a decision.' },
      { title: 'Authorization matched to the claim', body: 'Approved codes, dates and units are checked against what was performed before billing.' },
      { title: 'Appeals when needed', body: 'Specialists prepare payer-specific appeals or retro-authorization requests where allowed.' },
    ],
  },
  {
    slug: 'medical-eligibility-denials', audience: 'medical',
    title: 'Eligibility denials from coverage checked too late',
    short: 'Coverage is confirmed at check-in or not at all, so claims are denied for terminated plans, wrong payers or the wrong primary care provider.',
    why: 'Patients change employers and plans during the year, and HMO plans may require a specific assigned PCP or a referral. Checking at the front desk on the day leaves no time to fix problems.',
    fix: [
      { title: 'Verified before the visit', body: 'Coverage, copays, deductibles and PCP assignment are checked one to three days ahead.' },
      { title: 'Referrals confirmed', body: 'Visits that need a referral are confirmed before the patient arrives.' },
      { title: 'Demographics corrected', body: 'Payer, member ID and subscriber details are fixed in your EHR before the claim is created.' },
      { title: 'Automated checks, human follow-up', body: 'Routine checks are automated, and our team calls payers when the portal is not enough.' },
    ],
  },
  {
    slug: 'medical-coding-modifier-denials', audience: 'medical',
    title: 'Denials from coding and modifier errors',
    short: 'Missing modifiers, unsupported CPT codes and ICD-10 diagnoses that do not match the service lead to denials and underpaid claims.',
    why: 'Code sets and payer edits change every year, and providers document for patient care. Without a coding review and claim scrub before submission, small errors reach the payer and repeat.',
    fix: [
      { title: 'Every claim scrubbed', body: 'Claims are checked against payer rules and national edits before submission.' },
      { title: 'Specialty coders review flags', body: 'Specialty-trained coders review modifiers, CPT and ICD-10 codes the scrubber flags.' },
      { title: 'Root causes fixed', body: 'Denials are grouped by reason so repeat errors are fixed at the source.' },
      { title: 'Regular coding audits', body: 'Periodic audits check accuracy and compliance by provider.' },
    ],
  },
  {
    slug: 'medical-ar-over-90-days', audience: 'medical',
    title: 'Medical AR aging past 90 days',
    short: 'Insurance claims sit unpaid with no follow-up until they approach timely filing limits, and the older they get the less likely they are to be paid.',
    why: 'AR follow-up is the first task dropped when the billing team is stretched. Rejected, pended and lost claims go unnoticed when nobody works the aging report every day.',
    fix: [
      { title: 'Backlog sorted by value', body: 'Open claims are grouped by payer, age, balance and denial reason, and the most recoverable are worked first.' },
      { title: 'Payer by payer follow-up', body: 'Specialists check status, correct, resubmit or appeal each claim.' },
      { title: 'Deadlines tracked', body: 'Timely filing and appeal limits are watched for every payer.' },
      { title: 'Daily follow-up routine', body: 'New claims are worked before they reach the 90-day bucket.' },
    ],
  },
  {
    slug: 'medical-referral-denials', audience: 'medical',
    title: 'Specialist visits denied for missing referrals',
    short: 'A patient sees the specialist, then the claim is denied because the HMO or plan required a referral that was never on file.',
    why: 'Referral rules depend on the patient’s plan, and the referral must come from the right primary care provider and cover the right number of visits and dates. These details are rarely checked before the appointment.',
    fix: [
      { title: 'Referral needs flagged', body: 'New and follow-up specialist visits are checked for referral requirements when booked.' },
      { title: 'Referral requested early', body: 'Our team contacts the primary care office to get the referral before the visit.' },
      { title: 'Visit counts tracked', body: 'Remaining visits and end dates are tracked, and renewals are requested in time.' },
      { title: 'Correct details on the claim', body: 'Referral numbers and the referring provider are entered correctly on the claim.' },
    ],
  },
  {
    slug: 'physicians-charting-after-hours', audience: 'medical',
    title: 'Physicians buried in inbox work after hours',
    short: 'Refill requests, referral paperwork, prior authorization forms and patient messages pile up, and doctors clear them at night.',
    why: 'Administrative tasks flow into the provider’s inbox because no one else is assigned to them. Each task is small, but together they take hours away from patients and family.',
    fix: [
      { title: 'Virtual medical assistants', body: 'Trained remote assistants work inside your EHR on the tasks you assign.' },
      { title: 'Inbox triaged daily', body: 'Messages, refill requests and forms are prepared, so providers only review and sign.' },
      { title: 'Paperwork handled', body: 'Referral packets and prior authorization forms are completed and sent.' },
      { title: 'Your rules, your workflow', body: 'Assistants follow your protocols and escalate anything clinical to your team.' },
    ],
  },

  // ---------------- Growing practices ----------------
  {
    slug: 'credentialing-new-providers', audience: 'growth',
    title: 'New providers who cannot bill yet',
    short: 'A new physician or dentist starts seeing patients before payer credentialing is finished, and their claims cannot be paid.',
    why: 'Every payer has its own credentialing forms, documents and timelines, and applications are often returned for small errors. Without steady follow-up they sit in a queue for months.',
    fix: [
      { title: 'Credentialing starts at hiring', body: 'Applications begin as soon as a provider signs, not on their first day.' },
      { title: 'Complete applications', body: 'CAQH profiles, licenses and supporting documents are prepared once and kept current.' },
      { title: 'Followed up to approval', body: 'Each payer application is tracked until the provider is active and linked to your group.' },
      { title: 'Re-credentialing on time', body: 'Renewal and expiry dates are tracked so no provider drops out of network.' },
    ],
  },
  {
    slug: 'new-practice-billing-setup', audience: 'growth',
    title: 'Opening a new practice without billing in place',
    short: 'The opening date is set, but payer enrollment, clearinghouse setup, fee schedules and billing procedures are not ready.',
    why: 'A practice launch has many moving parts, and billing is often planned last even though it decides when revenue starts. Mistakes made during setup keep causing denials for months.',
    fix: [
      { title: 'Timeline from opening day back', body: 'Enrollment, credentialing and system setup are scheduled backward from your opening date.' },
      { title: 'Systems tested before patients', body: 'Clearinghouse connections, payer IDs and fee schedules are set up and tested in advance.' },
      { title: 'Procedures written down', body: 'Check-in, verification, charge entry and follow-up steps are documented for your staff.' },
      { title: 'Billing from the first claim', body: 'An embedded billing team runs your revenue cycle from day one.' },
    ],
  },
  {
    slug: 'multi-location-inconsistent-processes', audience: 'growth',
    title: 'Every location runs billing its own way',
    short: 'Each office verifies insurance, enters charges and follows up differently, so results vary and problems hide in the group totals.',
    why: 'Groups grow by opening or acquiring locations, and each one keeps its own habits, staff and shortcuts. Without shared standard operating procedures, there is no consistent way of working.',
    fix: [
      { title: 'One set of SOPs', body: 'Standard procedures for every billing and front office task, adapted only where a location truly differs.' },
      { title: 'One shared team', body: 'An embedded team works across all locations using the same steps.' },
      { title: 'Training built in', body: 'New staff learn one way of working, whichever office they join.' },
      { title: 'New sites onboarded fast', body: 'Each new location starts on the group’s processes from its first day.' },
    ],
  },
  {
    slug: 'no-revenue-view-across-locations', audience: 'growth',
    title: 'No clear view of revenue across locations',
    short: 'Reports come from different systems and formats, so owners cannot compare collections, denials or AR between offices.',
    why: 'Locations often use different software or set up reports differently. Leadership ends up with spreadsheets that do not match and no early warning when one office starts slipping.',
    fix: [
      { title: 'Same KPIs for every office', body: 'Collections, denial rate, days in AR and other key numbers are defined the same way everywhere.' },
      { title: 'One shared dashboard', body: 'Real-time visibility into queues, payments and denials by location.' },
      { title: 'Regular reviews', body: 'Trends are reviewed with you so issues are caught early.' },
      { title: 'Summaries for owners', body: 'Clear summaries you can share with partners.' },
    ],
  },
  {
    slug: 'billing-staff-turnover', audience: 'growth',
    title: 'Hiring billing staff faster than you can train them',
    short: 'Each new provider or location needs more billers and front desk staff, and turnover means always recruiting and retraining.',
    why: 'Healthcare billing staff are hard to hire and harder to keep. Every departure takes knowledge with it, and work piles up while the next person is found and trained.',
    fix: [
      { title: 'Pre-vetted specialists', body: 'Trained billers, coders and assistants are ready to join your team.' },
      { title: 'Capacity on demand', body: 'Add people when volume grows and scale back when it does not.' },
      { title: 'Knowledge kept in SOPs', body: 'Processes are documented, so work continues when people change.' },
      { title: 'Less hiring overhead', body: 'Fewer job ads, interviews and training from scratch for your managers.' },
    ],
  },
  {
    slug: 'acquired-practice-ar-backlog', audience: 'growth',
    title: 'An acquired practice arrives with an AR backlog',
    short: 'A practice joins your group with months of unworked claims, unposted payments and its own billing habits.',
    why: 'Practices are often sold when the owner is stretched, so billing has usually fallen behind. The backlog needs working down quickly, before filing and appeal deadlines pass.',
    fix: [
      { title: 'Backlog assessed first', body: 'Open AR, unposted payments and denials are reviewed and sized in the first weeks.' },
      { title: 'Recoverable claims worked fast', body: 'Claims closest to their deadlines and highest in value are worked first.' },
      { title: 'Moved onto group processes', body: 'The new practice is moved onto your group’s SOPs and reporting.' },
      { title: 'Clean handover', body: 'You get a clear view of what was recovered and what remains.' },
    ],
  },
];

export const problemsFor = (a: Audience) => problems.filter((p) => p.audience === a);
