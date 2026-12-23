/**
 * Insurance Verification  (URL: /dental/insurance-verification)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx. Remove any unverified copy before launch.
 */
import type { DentalPage } from "../../types";
import type { Extras } from "../../extras";
import { links } from "../../links";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
    kind: "service",
    slug: "insurance-verification",
    name: "Insurance Verification",
    metaTitle: "Dental Insurance Verification Services | HBS",
    metaDescription:
      "Every patient verified 2–3 days before their visit: maximums, frequencies, waiting periods and missing-tooth clauses, entered in your PMS.",
    keyword: "dental insurance verification services",
    eyebrow: "Dental insurance verification",
    h1: "Dental insurance verification, done before the patient walks in",
    intro:
      "Your front desk shouldn't spend the morning on hold. We verify every patient on your schedule 2–3 business days ahead, enter a full benefits breakdown in your practice software, and flag anything that could surprise the patient at checkout.",
    includedTitle: "Checked for every patient",
    included: [
      "Eligibility and plan details",
      "Remaining maximum and deductible",
      "Frequency limits and history",
      "Waiting periods and missing-tooth clauses",
      "Notes entered in your PMS",
    ],
    quote: {
      quote: "I've been on hold for 40 minutes, and the patient is already in the chair.",
      by: "— What we hear from front desks every week",
      text: "Verification isn't hard. It's slow. Hold times, portals that show half the story, and a schedule that keeps changing. So it gets done at the last minute, or not at all.",
    },
    dayToDay: {
      label: "A normal week",
      heading: "Where verification breaks down, and what changes",
      rows: [
        { when: "Monday, 7:50 am", now: "The first patient arrives. Nobody checked their benefits, so the front desk calls the payer while the patient waits in the lobby.", withHbs: "Verified last Thursday. Maximum, frequencies and clauses are already in the chart." },
        { when: "During the visit", now: "The hygienist takes bitewings. The plan covers one set a year, and they were taken in June at another office.", withHbs: "Frequency history was checked by phone, so the chart says bitewings aren't due until June." },
        { when: "At checkout", now: "The crown estimate is wrong because of a downgrade nobody saw. The patient is upset at the front desk.", withHbs: "Downgrades and missing-tooth clauses are flagged before the visit, so the estimate is right." },
        { when: "Same-day emergency", now: "A patient in pain is squeezed in and treated with no verification at all.", withHbs: "Same-day add-ons are verified as soon as they're booked." },
      ],
    },
    centrepiece: {
      id: "iv-note",
      label: "What you get",
      heading: "This is what your team sees in the patient's chart",
    },
    stats: {
      heading: "Verification, by the numbers",
      items: [
        { value: "100%", label: "of patients on your schedule verified before they arrive" },
        { value: "2–3 days", label: "ahead of each appointment, so problems surface early" },
        { value: "8", label: "benefit details checked for every patient" },
      ],
      note: "Our standard for every HBS dental client.",
    },
    checklist: {
      label: "Every check, every time",
      heading: "Eight things we confirm before each visit",
      items: [
        { title: "Active coverage", text: "Effective date, termination date, plan type (PPO, DHMO, indemnity, Medicaid) and group number." },
        { title: "Maximums and deductibles", text: "Annual maximum, amount used, deductible and whether it's met, and whether it resets on the calendar or plan year." },
        { title: "Coverage by category", text: "Percentages for preventive, basic and major, plus any waiting periods by category." },
        { title: "Frequency limits", text: "Exams, prophies, bitewings, FMX or pano, fluoride, SRP and perio maintenance, with dates of last service." },
        { title: "Clauses that cause surprises", text: "Missing-tooth clause, alternate benefits, and downgrades on posterior composites and crowns." },
        { title: "Age limits", text: "Fluoride, sealants and orthodontic eligibility, plus any lifetime ortho maximum." },
        { title: "Pre-authorization", text: "Whether the planned procedure needs a predetermination before treatment." },
        { title: "Secondary coverage", text: "Coordination of benefits, and the birthday rule for children on two parents' plans." },
      ],
    },
    proof: [{ kind: "cost", heading: "than hiring a person just to verify insurance", text: "No hold time on your payroll, and cover on the days your own staff are out." }],
    faq: {
      heading: "Verification questions",
      items: [
        { title: "How far ahead do you verify?", text: "Usually 2–3 business days before the appointment. Same-day and emergency patients are verified as soon as they're booked." },
        { title: "Do you call the payer or only use portals?", text: "Both. Portals are fast, but they often miss frequency history and clauses, so we call when the details aren't there." },
        { title: "Can you verify secondary insurance?", text: "Yes. We check coordination of benefits and note which plan is primary." },
        { title: "Which software do you work in?", text: "The dental systems listed on this page, and most others. Ask us if yours isn't there." },
      ],
    },
    related: { heading: "Often paired with verification", links: [links.billing, links.treatment, links.frontDesk] },
    cta: { heading: "Hand us tomorrow's schedule.", text: "Get a free audit of how much time your team spends on verification, or hire us now and we'll start with next week's patients." },
    reviewedBy: "the HBS insurance verification team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Chart note for tomorrow, 9:00 am",
      caption: "Verified three days before the visit. Example patient.",
      rows: [
        { label: "Coverage", value: "Active PPO", tone: "ok" },
        { label: "Annual maximum left", value: "$1,080", tone: "plain" },
        { label: "Bitewings", value: "Not covered until 06/14", tone: "bad" },
        { label: "Missing-tooth clause", value: "Applies to #19", tone: "bad" },
        { label: "Estimate for checkout", value: "Ready", tone: "ok" },
      ],
    },
    ai: {
      heading: "Faster verification, still checked by a person",
      intro: "Portals are fast but incomplete. AI pulls what they show in seconds, and a person fills the gaps by phone, so the chart note is complete before the patient arrives.",
      rows: [
        { task: "Benefits breakdown", ai: "Reads payer portals and benefit documents, and drafts the breakdown for the chart.", human: "Calls the payer for anything the portal leaves out, like frequency history, and signs off the note." },
        { task: "Same-day patients", ai: "Spots patients added to today's schedule who haven't been verified.", human: "Verifies them straight away and tells your front desk what to expect." },
      ],
    },
    faqFirstGroup: "About verification",
    faqMore: [
      {
        name: "Before you start",
        items: [
          { title: "What do you need from us to start?", text: "Access to your practice software, the payer portals you already use, and your schedule. We set it up together on one short call." },
          { title: "What if a patient's insurance changes the morning of the visit?", text: "Tell us in your usual channel and we verify the new plan straight away, then update the chart note." },
          { title: "How is patient information protected?", text: "We sign a business associate agreement before we see any patient data, and we only work inside your systems." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: true,
    layout: "a",
  };
