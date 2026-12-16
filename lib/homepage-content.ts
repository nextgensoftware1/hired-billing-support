// All homepage copy lives here, so text can be edited without touching layout code.

export const ticker = [
  'Revenue Cycle Management', 'AR Recovery', 'Medical Billing', 'Dental Billing', 'Provider Credentialing', 'Payer Enrollment',
  'Prior Authorization', 'Insurance Verification', 'Virtual Medical Assistants', 'Front Desk Support',
  'Scheduling & Coordination', 'Denial Management', 'Medical Coding', 'Marketing & Patient Engagement',
];

export const sampleWorkflow = [
  { label: 'Eligibility and benefits review', who: 'Before the visit' },
  { label: 'Prior authorization support', who: 'Before the visit' },
  { label: 'Claim follow-up', who: 'After submission' },
  { label: 'Payment posting', who: 'On payment' },
];

export const audienceCards = [
  { key: 'Dental', href: '/dental', title: 'Dental practices', more: 'See support for dental practices', body: 'General dentistry, specialty and multi-chair dental offices.',
    items: ['Dental billing & CDT coding', 'Dental insurance breakdowns', 'Hygiene recall & scheduling', 'PPO payment posting'] },
  { key: 'Medical', href: '/medical', title: 'Medical practices', more: 'See support for medical practices', body: 'Primary care, behavioral health, urgent care, orthopedics, cardiology and more.',
    items: ['Medical billing & RCM', 'Prior authorization & referrals', 'CPT & ICD-10 coding review', 'Virtual medical assistants'] },
  { key: 'Growth', href: '/medical/new-practices', title: 'Growing practices', more: 'See support for growing practices', body: 'Start-ups, expanding and multi-location groups, FQHCs and enterprise.',
    items: ['New practice billing setup', 'Provider credentialing & enrollment', 'Multi-location SOPs & reporting', 'Billing teams that scale'] },
];

export const specialties = ['Primary Care', 'Behavioral Health', 'Urgent Care', 'Dental', 'Orthopedics', 'Cardiology'];

export const model = [
  { kicker: 'Embedded teams', title: 'A back office that', em: 'shows up on Monday morning.', body: 'Pre-vetted staff, onboarded into your EHR and your SOPs.', tags: ['RCM', 'AR', 'VA', 'FRONT'] },
  { kicker: 'Tools + people', title: 'Tools support workflows.', em: 'People apply judgment.', body: 'Automation handles the repetitive checks. Specialists handle the exceptions.' },
  { kicker: 'Service scope', title: 'Support scoped to', em: 'your needs.', body: 'Take the full cycle, or start with one service.' },
  { kicker: 'Scales with you', title: 'Add capacity', em: 'when you need it.', body: 'Scale up or down as volume changes.' },
];

export const services = [
  { title: 'Revenue Cycle Management', href: '/medical/billing-rcm', body: 'End-to-end collections, from charge entry to final payment.', icon: 'cycle' },
  { title: 'AR Recovery & Follow-Up', href: '/medical/ar-denial-management', body: 'Old and aging AR worked down, payer by payer.', icon: 'clock' },
  { title: 'Medical & Dental Billing', href: '/medical/billing-rcm', body: 'Specialty-trained coders and billers for medical and dental claims.', icon: 'receipt' },
  { title: 'Prior Authorization', href: '/medical/prior-authorization', body: 'Authorizations requested and tracked before the visit.', icon: 'shield' },
  { title: 'Insurance Verification', href: '/medical/virtual-medical-assistants', body: 'Eligibility and benefits checked ahead of time.', icon: 'check' },
  { title: 'Virtual Medical Assistants', href: '/medical/virtual-medical-assistants', body: 'Remote assistants working inside your systems.', icon: 'user' },
  { title: 'Front Desk Support', href: '/medical/virtual-medical-assistants', body: 'Phones, intake and patient follow-up covered.', icon: 'phone' },
  { title: 'Scheduling & Coordination', href: '/medical/virtual-medical-assistants', body: 'Calendars kept full and no-shows followed up.', icon: 'calendar' },
  { title: 'Healthcare Operations Mgmt', href: '/medical/medical-groups', body: 'An embedded operations lead for larger practices.', icon: 'grid' },
];

export const aiPoints = [
  { title: 'Automated eligibility & scrubbing', body: 'Claims are checked against payer rules before submission.' },
  { title: 'AI-triaged denials', body: 'Denials are categorised and routed to the right specialist.' },
  { title: 'Human-led appeals', body: 'Payer-specific responses are prepared for review.' },
  { title: 'Real-time visibility', body: 'A shared dashboard with KPIs, queues, payments and denials.' },
];

export const aiFlow = ['Intake', 'AI Scrub', 'Specialist Queue', 'Human Judgment'];

export const security = [
  { title: 'Security requirements', body: 'Walk through your security expectations with us.' },
  { title: 'Information handling', body: 'Agree how information is accessed and handled.' },
  { title: 'Project agreements', body: 'Put the right agreements in place for your project.' },
  { title: 'Team onboarding', body: 'Plan access and onboarding for the team you work with.' },
];

export const faqs = [
  { q: 'How is this different from a typical VA or outsourcing company?', a: 'VA companies sell hours. We deliver outcomes. For RCM, we work on a percentage-of-collections model.' },
  { q: 'Which EHRs and PM systems do you work in?', a: 'Tell us which system you use and we will discuss fit during scoping.' },
  { q: 'How does onboarding work?', a: 'Onboarding is planned around your workflows, system access and support needs.' },
  { q: 'How do you handle security requirements?', a: 'We discuss them for each project. Please do not share patient health information through this website.' },
  { q: 'What does pricing look like?', a: 'It depends on the services and scope you need.' },
  { q: 'Can we start with just one service?', a: 'Yes.' },
  { q: 'Will the team really feel like ours?', a: 'Yes. They use your email domain, join your standups and report to your practice manager.' },
  { q: 'Do you provide dental billing services as well as medical billing?', a: 'Yes. We support dental practices with dental billing, insurance verification and recall scheduling, and medical practices with medical billing, RCM, prior authorization and coding.' },
  { q: 'Do you support growing and multi-location practices?', a: 'Yes. From start-ups opening their first office to multi-location groups, FQHCs and enterprise operations, the team scales with your volume.' },
];

// ---- Intro ("is your workflow broken?") ----
// Words cover medical, dental and growth work, so every visitor sees their own mess.
// [label, left %, top %, rotation deg, font px, style, column]
export type IntroWord = [string, number, number, number, number, 'ink' | 'alarm' | 'chip' | 'faint', number];
export const introWords: IntroWord[] = [
  // Medical & Dental Billing
  ['Revenue Cycle Management', 5, 13, -9, 26, 'ink', 0], ['Medical Billing', 57, 8, 7, 19, 'alarm', 0], ['Dental Billing', 74, 27, -12, 22, 'chip', 0],
  ['AR Recovery', 82, 64, 16, 20, 'ink', 0], ['Denial Management', 10, 60, 11, 21, 'alarm', 0], ['Payment Posting', 44, 80, -20, 15, 'faint', 0],
  // Coding & Compliance
  ['Medical Coding', 29, 24, 4, 26, 'chip', 1], ['Dental Coding (CDT)', 60, 47, -7, 18, 'ink', 1], ['Medical Auditing', 2, 39, -3, 14, 'faint', 1],
  ['Compliance & Reporting', 41, 56, -4, 17, 'ink', 1], ['Quality Assurance', 66, 85, 9, 16, 'alarm', 1], ['Insurance Verification', 23, 47, -17, 16, 'chip', 1],
  // Practice Management
  ['Provider Credentialing', 20, 86, -12, 19, 'ink', 2], ['Payer Enrollment', 85, 45, -24, 15, 'chip', 2], ['Practice Launch', 37, 5, 15, 16, 'faint', 2],
  ['Operations Management', 56, 36, 174, 17, 'ink', 2], ['Prior Authorization', 6, 78, 6, 17, 'alarm', 2], ['Analytics & Reporting', 15, 31, 13, 15, 'ink', 2],
  // Front Office & Growth
  ['Front Desk Support', 38, 67, -8, 21, 'ink', 3], ['Scheduling & Recalls', 84, 16, 21, 17, 'alarm', 3], ['Virtual Medical Assistants', 60, 72, 3, 15, 'faint', 3],
  ['Patient Engagement', 74, 92, -6, 16, 'chip', 3], ['Practice Marketing', 2, 92, 4, 18, 'alarm', 3], ['Growth Planning', 46, 15, -14, 17, 'faint', 3],
];
export const introErrors: [string, number, number, number][] = [
  ['CLAIM DENIED', 45, 26, -6], ['PRE-AUTH MISSING', 3, 23, 8], ['ERR: ELIGIBILITY', 70, 57, -4],
  ['CDT CODE MISMATCH', 28, 94, 5], ['NARRATIVE MISSING', 79, 80, -9], ['UNPOSTED PAYMENT', 47, 45, 12],
  ['NO-SHOW: NO FOLLOW-UP', 2, 69, -5], ['RECALL LIST EMPTY', 18, 5, 6],
];
export const introColumns = ['Medical & Dental Billing', 'Coding & Compliance', 'Practice Management', 'Front Office & Growth'];
