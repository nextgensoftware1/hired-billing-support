/**
 * Solo & family practice  (URL: /dental/general-family)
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
      ],
    },
    related: { heading: "Services small offices start with", links: [links.verification, links.ar, links.frontDesk] },
    cta: { heading: "Get your evenings back.", text: "The free audit shows how many hours a week your team spends on billing and phones, and which of them we can take." },
    reviewedBy: "the HBS dental billing team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Who does what this week",
      caption: "Your team keeps the patients. We take the back office.",
      rows: [
        { label: "Greeting patients", value: "Your team", tone: "plain" },
        { label: "Insurance verification", value: "HBS", tone: "ok" },
        { label: "Claims and posting", value: "HBS", tone: "ok" },
        { label: "Unpaid claims", value: "HBS", tone: "ok" },
        { label: "Overflow and lunch calls", value: "HBS", tone: "ok" },
      ],
    },
    ai: {
      heading: "Big-office tools, small-office feel",
      intro: "Small offices rarely get modern tools. With HBS you get them without buying or learning anything new: AI behind the scenes, and a person you know by name.",
      rows: [
        { task: "Back-office checks", ai: "Does the first pass on verification and claim checks, so nothing waits for a quiet afternoon.", human: "Handles everything that talks to a payer or a patient." },
        { task: "Your monthly report", ai: "Pulls production, collections and AR from your software into one page.", human: "Your HBS lead walks you through it on a short call." },
      ],
    },
    faqFirstGroup: "Questions from small offices",
    faqMore: [
      {
        name: "Fitting into a small team",
        items: [
          { title: "What if our office manager is also our biller?", text: "That's most of the offices we work with. We take the billing work so they can run the office." },
          { title: "Do you cover holidays and sick days?", text: "Yes. The work carries on while your own staff are away." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: true,
    layout: "b",
  };
