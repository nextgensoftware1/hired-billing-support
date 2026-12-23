/**
 * Multi-location / DSO  (URL: /dental/dso)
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
        { title: "Can you work alongside our central billing team?", text: "Yes. Many groups use us for overflow, AR clean-up or new acquisitions." },
        { title: "Do you sign a BAA for the whole group?", text: "Yes, one agreement covering every location." },
        { title: "What do you need from us to start?", text: "Access to each location's software, payer list and an aging report." },
      ],
    },
    related: { heading: "Services groups use most", links: [links.ar, links.ppo, links.verification] },
    cta: { heading: "One billing team across all your offices.", text: "The free audit compares AR and denials across your locations and shows where each one is losing money." },
    reviewedBy: "the HBS dental billing team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Group snapshot, this week",
      caption: "Sample with made-up figures.",
      rows: [
        { label: "Location A", value: "22 days in AR", tone: "ok" },
        { label: "Location B", value: "31 days in AR", tone: "plain" },
        { label: "Location C", value: "41 days in AR", tone: "bad" },
        { label: "New office", value: "Onboarding, week 3", tone: "plain" },
      ],
    },
    ai: {
      heading: "One view of every location",
      intro: "More locations means more to watch. AI keeps an eye on every office the same way; your HBS lead turns what it finds into action.",
      rows: [
        { task: "Reporting", ai: "Pulls the same figures from each location's software into one scorecard.", human: "Your HBS group lead reviews it with your operations team." },
        { task: "Consistency", ai: "Flags locations where work is falling behind the agreed process.", human: "Finds out why and fixes it with that office." },
      ],
    },
    faqFirstGroup: "Questions from groups and DSOs",
    faqMore: [
      {
        name: "Growing with you",
        items: [
          { title: "How do you handle a new acquisition?", text: "We take over its payers, fee schedules and open AR, and move it onto your group's process." },
          { title: "Can each location have its own contact?", text: "Yes. Office managers have a contact for their location, and the group has one lead." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: true,
    layout: "a",
  };
