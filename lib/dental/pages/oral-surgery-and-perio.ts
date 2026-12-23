/**
 * Oral surgery & perio  (URL: /dental/oral-surgery-periodontics)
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
        { title: "Can you help with referral letters to general dentists?", text: "We can send treatment updates and reports to referring offices on your behalf." },
        { title: "How do you handle a denied pre-authorization?", text: "We find out why, send what's missing, and appeal with your clinical notes if needed." },
      ],
    },
    related: { heading: "Related services", links: [links.billing, links.ar, links.verification] },
    cta: { heading: "Bill the right plan the first time.", text: "The free audit reviews recent surgical claims and shows where medical billing or pre-authorizations could have paid more." },
    reviewedBy: "the HBS dental billing team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Referral: extractions, #17 and #32",
      caption: "Example case, checked before the consultation.",
      rows: [
        { label: "Dental plan", value: "Verified", tone: "ok" },
        { label: "Medical plan", value: "Verified", tone: "ok" },
        { label: "Pre-authorization", value: "Approved", tone: "ok" },
        { label: "IV sedation", value: "Billed in the payer's time units", tone: "ok" },
      ],
    },
    ai: {
      heading: "The right plan, found sooner",
      intro: "Specialty cases have more ways to go wrong. AI spots the ones that need a closer look; a specialist biller takes it from there.",
      rows: [
        { task: "Which plan pays", ai: "Reads each referral and the planned procedures, and flags cases that may belong on the medical plan.", human: "Checks the medical policy and builds the medical claim when it does." },
        { task: "Pre-authorizations", ai: "Tracks every pending pre-authorization and its deadline.", human: "Follows up with the payer, and appeals when one is denied." },
      ],
    },
    faqFirstGroup: "About specialty billing",
    faqMore: [
      {
        name: "Medical billing",
        items: [
          { title: "Do you bill medical insurance for dental procedures?", text: "Yes, when the diagnosis and the patient's medical plan support it, using CPT and ICD-10 codes on the CMS-1500 form." },
          { title: "What do you need from our surgeons?", text: "Clear notes with the diagnosis and the reason for the procedure. We'll tell you if a note needs more for a medical claim." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "a",
  };
