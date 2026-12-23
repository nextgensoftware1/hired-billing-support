/**
 * Orthodontics  (URL: /dental/orthodontics)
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
        { title: "Can you clean up cases that stopped paying?", text: "Yes. We review active cases, find the ones where insurance stopped paying, and follow them up." },
        { title: "Do you handle adult ortho and aligners?", text: "Yes. Fewer plans cover adults, so we confirm coverage before the case starts." },
        { title: "Who talks to parents about payment plans?", text: "Your treatment coordinator sets the plan. We handle reminders and overdue payments if you want us to." },
      ],
    },
    related: { heading: "Related services", links: [links.verification, links.ar, links.billing] },
    cta: { heading: "Make sure every ortho case pays in full.", text: "The free audit reviews your active cases and shows where insurance payments have stopped." },
    reviewedBy: "the HBS dental billing team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Case 1042, month 9",
      caption: "Example case.",
      rows: [
        { label: "Lifetime ortho maximum", value: "$1,500, none used before", tone: "ok" },
        { label: "Insurance installments", value: "Stopped after month 6", tone: "bad" },
        { label: "Found and refiled", value: "Payments restarted", tone: "ok" },
        { label: "Contract balance", value: "Matches insurance", tone: "ok" },
      ],
    },
    ai: {
      heading: "Every active case, checked every month",
      intro: "An ortho case runs for years, so small misses add up. AI checks every active case each month; a person chases what's missing.",
      rows: [
        { task: "Installments", ai: "Compares each active case with the payments insurance should have made so far.", human: "Calls the payer and refiles when a payment is missing." },
        { task: "Coverage changes", ai: "Flags patients whose insurance details have changed mid-treatment.", human: "Verifies the new plan and bills it for the remaining months." },
      ],
    },
    faqFirstGroup: "About orthodontic billing",
    faqMore: [
      {
        name: "Cases and contracts",
        items: [
          { title: "Can you take over cases that are already in treatment?", text: "Yes. We review every active case first, so we know what's been paid and what's still due." },
          { title: "Do you set up patient payment plans?", text: "Your treatment coordinator sets the plan. We keep the ledger right and follow up on missed payments if you want us to." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "b",
  };
