/** Page content in one place: edit copy here, not inside components. */

export const SITE = {
  url: 'https://hiredbillingsupport.com',
  pagePath: '/practice-growth',
  name: 'Hired Billing Support',
  legalName: 'Hired Billing Support LLC',
  salesPhone: '+1 607 292 2092',
  salesPhoneHref: 'tel:+16072922092',
  supportPhone: '+1 607 260 1528',
  supportPhoneHref: 'tel:+16072601528',
  email: 'hello@hiredbillingsupport.com',
  address: { street: '30 Bridge Road', city: 'Nanuet', region: 'NY', postal: '10954', country: 'US' },
  privacyUrl: 'https://hiredbillingsupport.com/privacy-policy',
};

export const PAGE_URL = `${SITE.url}${SITE.pagePath}`;

export const SEO = {
  title: 'Healthcare Referral Marketing & Practice Growth | HBS',
  description:
    'Grow your patient count through healthcare referral marketing, not bigger ad budgets. Referral development and outsourced intake for home care, home health and NEMT.',
  ogTitle: 'Practice Growth by HBS: Healthcare Referral Marketing',
  ogDescription: 'More patients from referrals, without more ad spend. Referral development, patient intake and billing from one team.',
  ogImage: `${SITE.url}/social-sharing-banner.png`,
};

export const MARQUEE = [
  'Home care agencies', 'Home health', 'NEMT', 'Behavioral health', 'Assisted living', 'Hospice',
  'Physical therapy', 'DME', 'Mobile labs', 'Dental specialists', 'Medical practices', 'Rehab centers',
];

export const PAINS = [
  { title: 'Capacity without clients', body: 'Staff and schedule slots sit open while admissions arrive in bursts.' },
  { title: 'One or two referral sources', body: 'When a single discharge planner changes jobs, volume drops.' },
  { title: 'Calls that go to voicemail', body: 'A family calling at 5:40 p.m. books with whoever answers first.' },
  { title: 'No time for outreach', body: 'Owners run payroll and cover shifts. Business development waits.' },
];

export type Service = {
  id: string; icon: 'building' | 'calendar' | 'person' | 'chart'; title: string; body: string;
  includes: string[]; featured?: boolean; optional?: boolean;
};

export const SERVICES: Service[] = [
  {
    id: 'svc-referral', icon: 'building', featured: true,
    title: 'Healthcare referral network development',
    body: 'We map referral sources in your territory, introduce your services and schedule meetings for you. You approve every organization before we reach out.',
    includes: ['Local market research', 'Referral source identification', 'Hospital & rehab outreach', 'Discharge planner outreach', 'Case manager introductions', 'Social worker outreach', 'Physician relationship development', 'Professional email outreach', 'LinkedIn outreach you authorize', 'Meeting scheduling', 'Relationship maintenance', 'Follow-up management', 'Referral activity reporting'],
  },
  {
    id: 'svc-intake', icon: 'calendar',
    title: 'Patient intake & appointment scheduling',
    body: 'Trained coordinators answer, follow up, verify eligibility and book consultations in your system. Clinical and admission decisions stay with your team.',
    includes: ['Incoming call management', 'Missed call follow-up', 'Inquiry follow-up', 'Administrative qualification', 'Insurance eligibility verification', 'Consultation scheduling', 'Appointment reminders', 'Intake documentation', 'Enrollment assistance', 'Authorized family communication'],
  },
  {
    id: 'svc-bizdev', icon: 'person',
    title: 'Dedicated business development support',
    body: 'A named remote coordinator who works as part of your team, runs outreach, keeps your CRM current and reviews results with you every week.',
    includes: ['Dedicated remote coordinator', 'Professional database research', 'Outreach campaign management', 'CRM management', 'Relationship tracking', 'Activity reporting', 'Weekly performance reviews', 'Coordination with your staff'],
  },
  {
    id: 'svc-acquisition', icon: 'chart', optional: true,
    title: 'Patient acquisition advertising',
    body: 'Local Google and Meta campaigns plus landing pages that bring inquiries from people who contact you directly. We never buy or resell patient lists.',
    includes: ['Google Ads management', 'Facebook & Instagram ads', 'Local marketing', 'Conversion landing pages', 'Patient inquiry generation', 'Callback request forms', 'Performance tracking', 'Consent-based nurturing'],
  },
];

export const REFERRAL_SOURCES = [
  'Hospital discharge planners', 'Case managers', 'Medical social workers', 'Primary care physicians',
  'Rehabilitation facilities', 'Skilled nursing facilities', 'Geriatric care managers', 'Community health organizations',
  'Hospice coordinators', 'Dialysis centers', 'Physician offices', 'Senior living communities',
];

export const NETWORK_NODES = ['Hospitals', 'Rehab centers', 'Skilled nursing', 'Physician offices', 'Case managers', 'Dialysis centers', 'Senior living', 'Hospice teams'];

export const STEPS = [
  { title: 'Understand your business', body: 'Services, coverage area, capacity, payers and goals.' },
  { title: 'Research your market', body: 'A target list of local referral sources for you to approve.' },
  { title: 'Start outreach', body: 'Professional introductions using messaging you sign off on.' },
  { title: 'Book meetings & inquiries', body: 'Meetings on your calendar; inquiries answered and scheduled.' },
  { title: 'Track results weekly', body: 'Outreach, meetings, inquiries, consultations and admissions.' },
];

/** futureUrl: planned industry pages. Link the card title once the page is live. */
export const INDUSTRIES_TOP = [
  { icon: 'homeCare', title: 'Home care agencies', futureUrl: '/home-care-marketing-services', body: 'Private-pay and waiver clients from discharge planners, care managers, senior communities and families searching online.' },
  { icon: 'homeHealth', title: 'Home health agencies', futureUrl: '/home-healthcare-lead-generation', body: 'Relationships with ordering physicians and hospital case managers, plus fast intake when a referral arrives.' },
  { icon: 'van', title: 'NEMT companies', futureUrl: '/nemt-marketing-services', body: 'Dialysis centers, clinics, senior communities and private-pay riders to fill the gaps between broker trips.' },
] as const;

export const INDUSTRIES_MORE = [
  'Mental & behavioral health', 'Assisted living', 'Hospice & palliative care', 'Physical therapy',
  'Durable medical equipment', 'Mobile labs & phlebotomy', 'Dental specialists', 'Medical practices', 'Rehabilitation centers',
];

/** Internal links verified against the live HBS navigation; recheck before launch. */
export const JOURNEY = [
  { label: 'Referral development', href: '#svc-referral' },
  { label: 'Patient marketing', href: '#svc-acquisition' },
  { label: 'Patient intake', href: '#svc-intake' },
  { label: 'Insurance verification', href: `${SITE.url}/solutions/virtual-healthcare-solutions`, rcm: true },
  { label: 'Appointment scheduling', href: '#svc-intake' },
  { label: 'Medical billing', href: `${SITE.url}/solutions/medical-billing-rcm`, rcm: true },
  { label: 'Denial management', href: `${SITE.url}/solutions/ar-denial-fixation`, rcm: true },
  { label: 'Accounts receivable', href: `${SITE.url}/solutions/ar-management`, rcm: true },
  { label: 'Payment collection', href: `${SITE.url}/solutions/rcm-management`, rcm: true },
];

export const PRICING_POINTS = [
  'A flat monthly fee based on services and coverage hours',
  'Never tied to the number of referrals or patients you receive',
  'No ad budget required; ad spend, if you choose it, goes to the platforms',
  'Written proposal after a free consultation',
];

export const IN_HOUSE_VS_HBS = [
  ['Start', 'Recruit, hire, train', 'Onboard to your systems'],
  ['Coverage', 'Gaps during PTO and turnover', 'Team backup'],
  ['Billing know-how', 'Varies', 'Built in'],
  ['Scaling', 'Another hire', 'Adjust hours'],
  ['Management', 'On you', 'HBS supervises'],
];

export const FAQ_CATEGORIES = [
  { id: 'start', label: 'Getting started' },
  { id: 'results', label: 'Results' },
  { id: 'cost', label: 'Cost' },
  { id: 'ops', label: 'Operations' },
] as const;
export type FaqCategory = (typeof FAQ_CATEGORIES)[number]['id'];

/** `lead` is the bold one-line answer; `body` follows it. The FAQPage JSON-LD is built from this same data. */
export const FAQS: { cat: FaqCategory; q: string; lead: string; body: string }[] = [
  { cat: 'start', q: 'How does healthcare referral marketing work?', lead: 'It makes sure the professionals who coordinate care know you.', body: 'We identify discharge planners, case managers and physician offices in your area, introduce your services, and stay in regular contact so they know your coverage, payers and start times. It never involves paying for referrals; the choice stays with the professional and the patient.' },
  { cat: 'start', q: 'How can I get more clients for my home care agency?', lead: 'Build referral relationships and answer every inquiry fast.', body: 'Discharge planners, geriatric care managers and senior communities are the strongest sources. The agency that picks up quickly and can confirm a start date usually wins the client.' },
  { cat: 'start', q: 'How do you build relationships with discharge planners and case managers?', lead: 'By being useful, consistently.', body: 'We find who handles placements at each facility, request a short introduction, and share what they need: coverage area, services, payers and how fast you can start. Reliable service on early referrals earns more over time.' },
  { cat: 'cost', q: 'Do we need an advertising budget?', lead: 'No.', body: 'Our core service grows your patient count through referral marketing, which needs no ad budget. Advertising is an optional add-on, paid directly to the platforms.' },
  { cat: 'cost', q: 'How much do your services cost?', lead: 'A flat monthly fee', body: 'based on the services and hours you need, set out in a written proposal after a free consultation. Fees are never tied to referral or patient volume.' },
  { cat: 'results', q: 'Do you guarantee new patients?', lead: 'No.', body: 'Referral sources and patients make their own choices, so no one can ethically guarantee admissions. We commit to a defined level of outreach and intake work, reported weekly.' },
  { cat: 'results', q: 'How long does referral development take?', lead: 'First meetings usually happen within several weeks;', body: 'steadier referrals build over a few months, depending on your market and how quickly you respond to early referrals.' },
  { cat: 'results', q: 'How do you measure performance?', lead: 'With a weekly report.', body: 'It covers organizations contacted, meetings booked, referral sources activated, inquiries, consultations and, where your systems record them, admissions.' },
  { cat: 'ops', q: 'Do you provide patient leads?', lead: "No, we don't sell leads or lists.", body: 'Inquiries come from people who contact you directly, and they belong to you.' },
  { cat: 'ops', q: 'Can you manage our existing patient inquiries?', lead: 'Yes.', body: 'Many clients start here: overflow and after-hours calls, missed-call follow-up, insurance verification and scheduling, using your scripts and systems.' },
  { cat: 'ops', q: 'Can you also manage medical billing?', lead: 'Yes.', body: 'Medical and dental billing, revenue cycle management, verification, denial management, AR and credentialing are established HBS services.' },
  { cat: 'ops', q: 'How do you protect patient information?', lead: 'Outreach uses no patient data at all.', body: 'When intake or billing does, we work under a business associate agreement, use access you control and keep patient details out of marketing and analytics tools.' },
];

export const faqAnswerText = (f: (typeof FAQS)[number]) => `${f.lead} ${f.body}`;
