/**
 * Content for the practice-type pages under /dental/[slug].
 *
 * Every page deliberately has its own opening, centrepiece, section titles and
 * closing so no two pages read alike. Text in [square brackets] must be replaced
 * with real facts before launch.
 */

import type { DentalPage } from "./types";
import { links } from "./links";


export const practices: DentalPage[] = [
  /* ------------------------------------------------------------------ */
  {
    kind: "practice",
    slug: "general-family",
    name: "Solo & family practice",
    metaTitle: "Billing & Front Desk Help for Solo Dental Practices | HBS",
    metaDescription:
      "For solo and family dental offices where one person runs the front desk and the billing. We take verification, claims, AR and recall off their plate.",
    keyword: "solo dental practice billing",
    eyebrow: "For solo & family practices",
    h1: "Billing and front desk help for solo and family dental practices",
    intro:
      "In a small office, the office manager is also the biller, the scheduler and the person who answers every call. When they're out sick, nothing gets billed. We become the back office a solo practice never had room to hire.",
    includedTitle: "What we take off your plate",
    included: [
      "Insurance verification for whole families",
      "Daily claims and payment posting",
      "AR follow-up and denials",
      "Recall and family scheduling",
      "Cover when your staff are away",
    ],
    quote: {
      quote: "I do the billing on Sunday nights, because there's no time during the week.",
      by: "— An owner-dentist, and far from the only one",
      text: "Small offices don't have a billing department. They have one or two people doing five jobs, and the doctor finishing what's left after hours. Nothing is wrong with the team. There are just more tasks than hands.",
    },
    dayToDay: {
      label: "A week in a small office",
      heading: "When one person does five jobs",
      rows: [
        { when: "Monday, 8:00 am", now: "The office manager checks voicemail, verifies insurance and greets patients, all at once.", withHbs: "Today's patients were verified last week, and overflow calls come to us." },
        { when: "Family visit", now: "Three children on two parents' plans. Forty minutes on the phone working out who pays first.", withHbs: "The whole family is verified together ahead of time, birthday rule applied." },
        { when: "Someone's out sick", now: "Billing stops for the week, and Monday's claims go out on Friday.", withHbs: "The work carries on. Nothing piles up while they're away." },
        { when: "Sunday night", now: "The doctor posts payments at the kitchen table.", withHbs: "Payments are posted, and a one-page report is waiting on Monday." },
      ],
    },
    centrepiece: {
      id: "solo-hats",
      label: "One person, five jobs",
      heading: "What your office manager keeps, and what we take",
      sub: "Your team stays with patients. The work that happens on hold, on portals and in reports comes to us.",
    },
    stats: {
      heading: "What a small office gets",
      items: [
        { value: "$700K", label: "saved on staffing at Dr. Ruth's practice" },
        { value: "50–60%", label: "less than hiring another person in-house" },
        { value: "4", label: "back-office jobs taken off your team" },
      ],
      note: "$700K: Dr. Ruth's practice, results with HBS. 50–60%: typical for HBS clients.",
    },
    checklist: {
      label: "Day to day",
      heading: "Back-office work for a small office",
      items: [
        { title: "Family verification", text: "Parents and children on the same or different plans, checked together before a family visit." },
        { title: "Daily claims", text: "Sent every business day with X-rays and narratives, not batched on a Friday." },
        { title: "Payment posting", text: "ERAs and EOBs posted, so the ledger matches what insurance actually paid." },
        { title: "AR follow-up", text: "Unpaid claims called on before they age past 60 days." },
        { title: "Family recall", text: "Siblings booked back to back, so parents make one trip instead of three." },
        { title: "Balance calls", text: "Friendly reminders about what patients owe after insurance has paid." },
        { title: "Holiday and sick cover", text: "The work carries on when someone on your team is out." },
        { title: "A monthly report for the owner", text: "Production, collections and AR on one page, explained on a short call." },
      ],
    },
    proof: [
      { kind: "cost", heading: "than hiring a second front-desk person", text: "No payroll taxes, benefits or training, and no gap when someone leaves." },
    ],
    faq: {
      heading: "Questions from solo offices",
      items: [
        { title: "We're a one-doctor office. Are we too small?", text: "No. Many of the offices we support have one dentist and two or three staff." },
        { title: "Will our office manager lose their job?", text: "No. They stop doing the work that keeps them on hold, and spend that time with patients." },
        { title: "Can we start with only part of the work?", text: "Yes. Most small offices start with verification or AR and add more later." },
        { title: "Who do we talk to?", text: "One named person at HBS who knows your office. Your point of contact is assigned before work begins." },
      ],
    },
    related: { heading: "Services small offices start with", links: [links.verification, links.ar, links.frontDesk] },
    cta: { heading: "Get your evenings back.", text: "The free audit shows how many hours a week your team spends on billing and phones, and which of them we can take." },
    reviewedBy: "the HBS dental billing team",
  },

  /* ------------------------------------------------------------------ */
  {
    kind: "practice",
    slug: "orthodontics",
    name: "Orthodontics",
    metaTitle: "Orthodontic Billing & Insurance Services | HBS",
    metaDescription:
      "Ortho billing that tracks every case to the last payment: lifetime maximums, periodic claims, insurance changes mid-treatment and patient payment plans.",
    keyword: "orthodontic billing services",
    eyebrow: "For orthodontic practices",
    h1: "Orthodontic billing that follows every case to the last payment",
    intro:
      "An ortho case is paid over 18 to 30 months, not on the day of treatment. Insurance pays in installments, patients pay on contracts, and coverage changes halfway through. We track each case until the full fee is collected.",
    includedTitle: "Built for ortho",
    included: [
      "Ortho benefit verification",
      "Banding and periodic claims",
      "Insurance changes mid-treatment",
      "Patient contract reconciliation",
      "Overdue payment follow-up",
    ],
    dayToDay: {
      label: "Where ortho money leaks",
      heading: "Ortho cases rarely fail at the start. They leak in the middle.",
      rows: [
        { when: "Month 9", now: "Insurance installments stopped in month 6. Nobody noticed.", withHbs: "Every active case is checked monthly against what insurance should have paid." },
        { when: "New patient", now: "The lifetime maximum was used at a previous office. You find out after the case has started.", withHbs: "Remaining ortho benefit is confirmed before the contract is signed." },
        { when: "A parent changes jobs", now: "The new plan could pay the rest of the case, but it's never billed.", withHbs: "New coverage is verified and billed for the remaining months." },
        { when: "Debond", now: "The contract balance doesn't match what insurance paid, and the family disputes the bill.", withHbs: "Contract and insurance payments are reconciled before the braces come off." },
      ],
    },
    centrepiece: {
      id: "ortho-timeline",
      label: "One case, start to finish",
      heading: "How a comprehensive ortho case gets paid",
      sub: "Each payer handles ortho differently. These are the points where we check that money is still arriving.",
      white: true,
    },
    stats: {
      heading: "Ortho cases, by the numbers",
      items: [
        { value: "100%", label: "of active cases checked against expected payments every month" },
        { value: "18–30", label: "months of payments tracked on every case" },
        { value: "$1.2M", label: "recovered from Dr. Ruth's unpaid claims" },
      ],
      note: "$1.2M: Dr. Ruth's practice, results with HBS. Other figures: our standard for every client.",
    },
    checklist: {
      label: "What we track",
      heading: "Ortho billing, case by case",
      items: [
        { title: "Ortho benefits", text: "Lifetime maximum, amount already used, age limit and how the plan pays: up front, monthly or quarterly." },
        { title: "Banding claims", text: "Sent at the start of treatment with the right code (D8080 for adolescents, D8090 for adults) and the records the payer asks for." },
        { title: "Periodic claims", text: "Submitted on the schedule each payer requires, so installments keep coming." },
        { title: "Payment tracking", text: "Every active case checked monthly against what insurance should have paid so far." },
        { title: "Insurance changes", text: "New coverage verified mid-treatment and billed for the remaining months." },
        { title: "Transfer cases", text: "Patients moving in or out, with the paid and remaining amounts worked out." },
        { title: "Patient contracts", text: "Contract balances reconciled with insurance payments, so statements are right." },
        { title: "Overdue payments", text: "Families behind on monthly payments called kindly and early." },
      ],
    },
    proof: [
      { kind: "ruth", label: "Hear it from a dentist", text: "Watch Dr. Ruth talk about the support her office gets from HBS." },
    ],
    faq: {
      heading: "Orthodontic billing questions",
      items: [
        { title: "Do you work with ortho-specific software?", text: "We work inside the systems your office uses. Compatibility is confirmed during setup." },
        { title: "Can you clean up cases that stopped paying?", text: "Yes. We review active cases, find the ones where insurance stopped paying, and follow them up." },
        { title: "Do you handle adult ortho and aligners?", text: "Yes. Fewer plans cover adults, so we confirm coverage before the case starts." },
        { title: "Who talks to parents about payment plans?", text: "Your treatment coordinator sets the plan. We handle reminders and overdue payments if you want us to." },
      ],
    },
    related: { heading: "Related services", links: [links.verification, links.ar, links.billing] },
    cta: { heading: "Make sure every ortho case pays in full.", text: "The free audit reviews your active cases and shows where insurance payments have stopped." },
    reviewedBy: "the HBS dental billing team",
  },

  /* ------------------------------------------------------------------ */
  {
    kind: "practice",
    slug: "oral-surgery-periodontics",
    name: "Oral surgery & perio",
    metaTitle: "Oral Surgery & Periodontal Billing Services | HBS",
    metaDescription:
      "Billing for oral surgeons and periodontists: dental and medical claims, sedation, grafts, pre-authorizations and perio frequencies handled correctly.",
    keyword: "oral surgery billing services",
    eyebrow: "For oral surgery & periodontal practices",
    h1: "Oral surgery and periodontal billing, sent to the right plan",
    intro:
      "Specialty offices bill procedures that general offices rarely see: sedation by the minute, grafts, biopsies and cases that belong on the patient's medical plan. One wrong form or code and the claim comes back. We know which is which.",
    includedTitle: "Specialty billing we handle",
    included: [
      "Dental and medical claims",
      "Pre-authorizations for surgery",
      "Sedation and anesthesia billing",
      "Perio frequencies and charting",
      "Referral intake and verification",
    ],
    quote: {
      quote: "We had no idea this case could have gone to the patient's medical insurance.",
      by: "— A common discovery in specialty offices",
      text: "When a claim goes only to the dental plan, the office often collects less than it could. When it goes to the wrong plan, it's denied. Specialty billing is about knowing where each procedure belongs before the patient is in the chair.",
    },
    dayToDay: {
      label: "A specialty office's week",
      heading: "Where specialty claims go wrong",
      rows: [
        { when: "Referral arrives", now: "The patient is verified on their dental plan only.", withHbs: "Dental and medical plans are both checked before the consultation." },
        { when: "Before surgery", now: "No pre-authorization was sent, and the claim is denied afterwards.", withHbs: "Pre-authorization is sent with records and tracked until approved." },
        { when: "Sedation", now: "Billed as a flat fee when the payer pays by time units. It's underpaid.", withHbs: "Billed in the payer's time units, with start and end times documented." },
        { when: "Perio maintenance", now: "Billed too soon after scaling and root planing, and denied.", withHbs: "Perio frequencies are tracked for every plan." },
      ],
    },
    centrepiece: {
      id: "surgery-which-plan",
      label: "Dental or medical?",
      heading: "Which plan usually gets the claim",
      sub: "Every case depends on the diagnosis and the patient's plans. These are the questions we ask before surgery.",
    },
    stats: {
      heading: "Specialty billing, by the numbers",
      items: [
        { value: "2", label: "plans, dental and medical, checked for every referral" },
        { value: "100%", label: "of pre-authorizations tracked until a decision" },
        { value: "50–60%", label: "less than an in-house specialty biller" },
      ],
      note: "50–60%: typical for HBS clients. Other figures: our standard for every client.",
    },
    checklist: {
      label: "Our specialty work",
      heading: "What we handle for surgical and perio offices",
      items: [
        { title: "Medical and dental claims", text: "Medical claims built on the CMS-1500 with CPT and ICD-10 codes, dental claims on the ADA form with CDT codes." },
        { title: "Pre-authorizations", text: "Submitted before surgery, with records and narratives, and tracked until approved." },
        { title: "Sedation billing", text: "IV sedation billed in the time units each payer uses, with start and end times documented." },
        { title: "Grafts and implants", text: "Bone grafts, membranes and implant cases estimated and billed with the clauses checked first." },
        { title: "Perio frequencies", text: "Scaling and root planing, perio maintenance and osseous surgery tracked against each plan's limits." },
        { title: "Charting and narratives", text: "Perio charts and narratives attached where payers need them." },
        { title: "Referral intake", text: "Referred patients verified on both plans before the consultation." },
        { title: "Specialty AR", text: "Larger claims followed up quickly, because one unpaid surgery is a lot of money." },
      ],
    },
    proof: [
      { kind: "cost", heading: "than an in-house specialty biller", text: "Specialty billers are hard to hire and harder to replace. We bring the experience with us." },
    ],
    faq: {
      heading: "Surgical and perio billing questions",
      items: [
        { title: "Do you bill medical insurance?", text: "Yes, for the procedures where the patient's medical plan is the right payer." },
        { title: "Do you handle hospital or surgery centre cases?", text: "Facility billing needs are confirmed during your free audit." },
        { title: "Can you help with referral letters to general dentists?", text: "We can send treatment updates and reports to referring offices on your behalf." },
        { title: "How do you handle a denied pre-authorization?", text: "We find out why, send what's missing, and appeal with your clinical notes if needed." },
      ],
    },
    related: { heading: "Related services", links: [links.billing, links.ar, links.verification] },
    cta: { heading: "Bill the right plan the first time.", text: "The free audit reviews recent surgical claims and shows where medical billing or pre-authorizations could have paid more." },
    reviewedBy: "the HBS dental billing team",
  },

  /* ------------------------------------------------------------------ */
  {
    kind: "practice",
    slug: "dso",
    name: "Multi-location / DSO",
    metaTitle: "Dental Billing for DSOs & Multi-Location Groups | HBS",
    metaDescription:
      "One billing and front-desk support team for every location: the same process in each office, reports by location, and fast onboarding for new practices.",
    keyword: "DSO dental billing",
    eyebrow: "For multi-location groups & DSOs",
    h1: "One billing team for every location in your group",
    intro:
      "When each office does billing its own way, you can't compare locations, and you find problems at month-end. We run the same process in every office and report on every location the same way.",
    includedTitle: "For groups with two or more locations",
    included: [
      "The same workflow in every office",
      "Reports by location",
      "Credentialing for new providers",
      "Onboarding for new offices",
      "One point of contact for the group",
    ],
    dayToDay: {
      label: "Growing pains",
      heading: "What happens when a group grows faster than its back office",
      rows: [
        { when: "Monday", now: "Each office posts payments and follows up claims its own way.", withHbs: "One written process, used the same way in every location." },
        { when: "Mid-month", now: "You can't see AR by location until the month-end report.", withHbs: "AR for every location on one scorecard, every month." },
        { when: "A new acquisition", now: "Billing takes months to settle: new payers, new software, old AR.", withHbs: "Payers, fee schedules and open AR taken over in a planned handover." },
        { when: "A new dentist joins", now: "Their first claims are paid out of network because credentialing started late.", withHbs: "Credentialing starts before their first day." },
      ],
    },
    centrepiece: {
      id: "dso-scorecard",
      label: "Monthly report",
      heading: "Every location on one page",
      sub: "A sample of the location scorecard you receive each month.",
      white: true,
    },
    stats: {
      heading: "Across your locations",
      items: [
        { value: "1", label: "process, used the same way in every office" },
        { value: "100%", label: "of locations on one monthly scorecard" },
        { value: "50–60%", label: "less than building a central billing office" },
      ],
      note: "50–60%: typical for HBS clients. Other figures: our standard for every client.",
    },
    checklist: {
      label: "For the group",
      heading: "What we run across your locations",
      items: [
        { title: "Standard workflows", text: "One written process for verification, claims, posting and AR, used in every office." },
        { title: "Location reporting", text: "Days in AR, denials and collections by location, compared side by side." },
        { title: "Credentialing", text: "New providers enrolled with each payer before their first patient." },
        { title: "New office onboarding", text: "Payers, fee schedules and open AR taken over when you add a practice." },
        { title: "Several practice systems", text: "We work in whichever software each location uses while you consolidate." },
        { title: "A dedicated team", text: "The same people work your group every day, so they learn your offices." },
        { title: "One point of contact", text: "A named lead for the group, plus a contact for each office manager." },
        { title: "Room to grow", text: "Add a location and we add capacity, without you hiring." },
      ],
    },
    steps: {
      heading: "How we take on a group",
      items: [
        { title: "Review", text: "We look at AR, denials and workflows in each location." },
        { title: "Standardise", text: "We agree one process with your operations lead." },
        { title: "Roll out", text: "Location by location, starting where the need is greatest." },
        { title: "Report", text: "Monthly scorecards for the group and each office." },
      ],
    },
    proof: [
      { kind: "ruth", label: "From a dentist we work with", text: "Dr. Ruth's office uses HBS behind its front desk. Watch her video on our Dental page." },
      { kind: "cost", heading: "than building a central billing office", text: "No hiring, training or management layer to build." },
    ],
    faq: {
      heading: "Questions from groups and DSOs",
      items: [
        { title: "How many locations do you support?", text: "We support multi-location offices. The exact scope is confirmed in your proposal." },
        { title: "Can you work alongside our central billing team?", text: "Yes. Many groups use us for overflow, AR clean-up or new acquisitions." },
        { title: "Do you sign a BAA for the whole group?", text: "Yes, one agreement covering every location." },
        { title: "What do you need from us to start?", text: "Access to each location's software, payer list and an aging report." },
      ],
    },
    related: { heading: "Services groups use most", links: [links.ar, links.ppo, links.verification] },
    cta: { heading: "One billing team across all your offices.", text: "The free audit compares AR and denials across your locations and shows where each one is losing money." },
    reviewedBy: "the HBS dental billing team",
  },

  /* ------------------------------------------------------------------ */
  {
    kind: "practice",
    slug: "pediatric",
    name: "Pediatric",
    metaTitle: "Pediatric Dental Billing & Medicaid Support | HBS",
    metaDescription:
      "Medicaid and CHIP verification, age-based frequency checks and dual coverage for pediatric dental offices.",
    keyword: "pediatric dental billing",
    eyebrow: "For pediatric dental practices",
    h1: "Pediatric dental billing and insurance support",
    intro:
      "Pediatric offices deal with problems general practices rarely see: Medicaid and CHIP rules that change by state, age limits on fluoride and sealants, and kids covered by two parents' plans. We handle that work so your team can focus on the kids and their parents.",
    includedTitle: "Built for pediatric offices",
    included: [
      "Medicaid and CHIP verification",
      "Age-based frequency checks",
      "Dual coverage and the birthday rule",
      "Claims and AR follow-up",
      "Parent calls and reminders",
    ],
    dayToDay: {
      label: "What makes it harder",
      heading: "Pediatric billing has more moving parts",
      rows: [
        { when: "Before the visit", now: "Medicaid eligibility changed this month. The claim is denied.", withHbs: "Eligibility is checked before every visit." },
        { when: "Two parents, two plans", now: "The wrong plan is billed first, and the claim comes back.", withHbs: "The birthday rule is applied and the primary plan confirmed." },
        { when: "A 15-year-old's fluoride", now: "Billed past the plan's age limit. The parents get a surprise bill.", withHbs: "Age limits are checked, and parents are told before the visit." },
        { when: "School holidays", now: "Recall calls happen too late, and the holiday appointments go unfilled.", withHbs: "Recall is planned around school breaks, when parents book most." },
      ],
    },
    centrepiece: {
      id: "pediatric-compare",
      label: "Why pediatric is different",
      heading: "The same billing work, with more moving parts",
      white: true,
    },
    stats: {
      heading: "For pediatric offices",
      items: [
        { value: "100%", label: "of children's eligibility checked before every visit" },
        { value: "2", label: "parents' plans sorted for every child with dual coverage" },
        { value: "50–60%", label: "less than another in-house biller" },
      ],
      note: "50–60%: typical for HBS clients. Other figures: our standard for every client.",
    },
    checklist: {
      label: "What we handle",
      heading: "Support for offices full of kids",
      items: [
        { title: "Medicaid and CHIP eligibility", text: "Checked before every visit, since eligibility can change month to month." },
        { title: "Age-based frequencies", text: "Fluoride, sealants and radiographs checked against age limits." },
        { title: "Dual coverage", text: "Birthday rule and coordination of benefits sorted before the visit." },
        { title: "Pre-authorizations", text: "Submitted where the state program requires them." },
        { title: "Claims and AR", text: "Clean claims, with follow-up on anything unpaid or denied." },
        { title: "Guardian details", text: "Subscriber and guardian information kept accurate in your PMS." },
        { title: "Parent calls", text: "Recall, confirmations and treatment follow-up with parents." },
        { title: "School-year scheduling", text: "Recall planned around school breaks, when parents book most." },
      ],
    },
    proof: [
      { kind: "cost", heading: "than another in-house biller", text: "With people who already know age limits, dual coverage and Medicaid rules." },
    ],
    faq: {
      heading: "Pediatric billing questions",
      items: [
        { title: "Do you know our state's Medicaid program?", text: "State-specific Medicaid experience is confirmed during your free audit." },
        { title: "Can you handle sedation and hospital cases?", text: "Yes, including the pre-authorizations they usually need." },
        { title: "How do you handle kids with two plans?", text: "We confirm primary and secondary using the birthday rule and the plan details before the visit." },
        { title: "Do you call parents?", text: "Yes: recall, confirmations and treatment plan follow-up, in your office's name." },
      ],
    },
    related: { heading: "Services pediatric offices use most", links: [links.verification, links.billing, links.frontDesk] },
    cta: { heading: "Let your team focus on the kids.", text: "Get a free audit of your pediatric billing (Medicaid, dual coverage and AR), or hire us now." },
    reviewedBy: "the HBS dental billing team",
  },
];

