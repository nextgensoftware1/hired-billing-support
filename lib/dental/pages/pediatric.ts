/**
 * Pediatric  (URL: /dental/pediatric)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx. Remove any unverified copy before launch.
 */
import type { DentalPage } from "../../types";
import type { Extras } from "../../extras";
import { links } from "../../links";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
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
        { title: "Can you handle sedation and hospital cases?", text: "Yes, including the pre-authorizations they usually need." },
        { title: "How do you handle kids with two plans?", text: "We confirm primary and secondary using the birthday rule and the plan details before the visit." },
        { title: "Do you call parents?", text: "Yes: recall, confirmations and treatment plan follow-up, in your office's name." },
      ],
    },
    related: { heading: "Services pediatric offices use most", links: [links.verification, links.billing, links.frontDesk] },
    cta: { heading: "Let your team focus on the kids.", text: "Get a free audit of your pediatric billing (Medicaid, dual coverage and AR), or hire us now." },
    reviewedBy: "the HBS dental billing team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "One family, two plans",
      caption: "Example family, checked before the visit.",
      rows: [
        { label: "Primary plan", value: "Dad's, by the birthday rule", tone: "ok" },
        { label: "Youngest, Medicaid", value: "Eligible this month", tone: "ok" },
        { label: "Fluoride, age 15", value: "Over the age limit, parents told", tone: "bad" },
        { label: "Next recall", value: "Booked over school break", tone: "ok" },
      ],
    },
    ai: {
      heading: "Fewer surprises for parents",
      intro: "Kids' coverage changes often. AI watches for the changes; a person checks them and talks to the parents.",
      rows: [
        { task: "Before the visit", ai: "Flags procedures on tomorrow's schedule that may be past a plan's age limit.", human: "Checks the plan and tells the parents before they arrive." },
        { task: "Eligibility", ai: "Re-checks Medicaid and CHIP eligibility for every child on the schedule.", human: "Follows up on any change and updates the chart." },
      ],
    },
    faqFirstGroup: "About pediatric billing",
    faqMore: [
      {
        name: "Parents and plans",
        items: [
          { title: "Who explains the bill to parents?", text: "We can, in your office's name, or we prepare the details for your front desk to explain." },
          { title: "Do you handle guardianship and custody changes?", text: "Yes. We keep the subscriber and guardian details in your software up to date as families tell you." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "a",
  };
