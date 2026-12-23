/**
 * AR & Denial Recovery  (URL: /dental/ar-denial-management)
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
    slug: "ar-denial-management",
    name: "AR & Denial Recovery",
    metaTitle: "Dental AR Recovery & Denial Management | HBS",
    metaDescription:
      "We work your aging report bucket by bucket: payer calls, corrected claims and appeals before claims pass timely filing.",
    keyword: "dental AR recovery",
    eyebrow: "Dental AR & denial management",
    h1: "Dental AR recovery for claims nobody has had time to chase",
    intro:
      "Every dental office has an aging report that keeps growing because the front desk is busy with patients. We work it bucket by bucket, calling payers, fixing and resubmitting claims, and writing appeals, before claims pass timely filing.",
    includedTitle: "Recovery work we do",
    included: [
      "30/60/90/120+ day follow-up",
      "Payer calls and claim status",
      "Corrected claims and resubmissions",
      "Written appeals with narratives",
      "One-time old AR clean-up",
    ],
    dayToDay: {
      label: "The life of an unpaid claim",
      heading: "How a claim slips from 30 days to written off",
      rows: [
        { when: "Day 30", now: "The claim hasn't paid. Nobody notices, because nobody owns the aging report.", withHbs: "We check its status with the payer and find out what's missing." },
        { when: "Day 60", now: "A denial letter arrives and goes into a pile on the desk.", withHbs: "The claim is corrected and resubmitted that week." },
        { when: "Day 120", now: "Timely filing is close. Everyone knows, but nobody has two free hours to call.", withHbs: "Oldest and largest claims are worked first, with appeals where they can be won." },
        { when: "Month end", now: "The aging report looks worse again, and the doctor asks why.", withHbs: "One report: what was recovered, what's pending, and what was closed and why." },
      ],
    },
    centrepiece: {
      id: "ar-buckets",
      label: "Your aging report",
      heading: "What's happening in each column, and what we do about it",
      white: true,
    },
    stats: {
      heading: "AR recovery, by the numbers",
      items: [
        { value: "$1.2M", label: "recovered from Dr. Ruth's unpaid claims" },
        { value: "100%", label: "of open claims tracked against each payer's filing deadline" },
        { value: "4", label: "aging columns worked, oldest and largest first" },
      ],
      note: "$1.2M: Dr. Ruth's practice, results with HBS. Other figures: our standard for every client.",
    },
    checklist: {
      label: "Recovery work",
      heading: "How old claims get paid",
      items: [
        { title: "Bucket-by-bucket follow-up", text: "Claims worked in order of value and age, so the biggest and oldest get attention first." },
        { title: "Payer calls", text: "We check status, find out what's missing, and note every call on the claim." },
        { title: "Corrected claims", text: "Wrong codes, missing tooth numbers or missing attachments fixed and resubmitted." },
        { title: "Appeals", text: "Written appeals with clinical narratives and supporting records for denials worth fighting." },
        { title: "Timely filing tracking", text: "Every claim watched against each payer's filing deadline." },
        { title: "Old AR clean-up", text: "A one-time project to work through claims your office has given up on." },
        { title: "Credit balances", text: "Overpayments and unapplied credits found and resolved." },
        { title: "Denial patterns", text: "We report why claims are denied, so the same mistake stops happening." },
      ],
    },
    steps: {
      heading: "Starting with a free AR review",
      items: [
        { title: "Free AR review", text: "We look at your aging report and tell you what's realistic to recover." },
        { title: "We prioritise", text: "By value, age and filing deadline." },
        { title: "We work it daily", text: "Calls, corrections and appeals." },
        { title: "We report progress", text: "What was recovered, what's pending, what was closed and why." },
      ],
    },
    proof: [],
    faq: {
      heading: "AR and denial questions",
      items: [
        { title: "Can you recover claims older than 90 days?", text: "Often, yes, as long as the claim is still within the payer's filing limit or can be appealed. We'll tell you honestly which ones are worth working." },
        { title: "Do you only do old AR, or ongoing follow-up too?", text: "Both. Many offices start with a clean-up project and keep us on for ongoing follow-up." },
        { title: "How do you report what you recovered?", text: "A monthly report showing recovered amounts, pending claims and closed claims with reasons." },
        { title: "Will you contact our patients about balances?", text: "Only if you want us to. Patient balance calls are part of our front desk support." },
      ],
    },
    related: { heading: "Stop AR from building up again", links: [links.billing, links.ppo, links.verification] },
    cta: { heading: "Find out what's still recoverable.", text: "Send us your aging report. The free audit shows which claims are worth working and roughly what they add up to." },
    reviewedBy: "the HBS AR recovery team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "bars",
      title: "Your aging report, before and after",
      caption: "Share of AR by age. Example office after six months.",
      bars: [
        { label: "0–30 days", before: 38, after: 52 },
        { label: "31–60 days", before: 26, after: 28 },
        { label: "61–90 days", before: 18, after: 12 },
        { label: "90+ days", before: 30, after: 8 },
      ],
    },
    ai: {
      heading: "AI finds the claims. People get them paid.",
      intro: "The hard part of AR isn't knowing claims are unpaid. It's getting through them. AI decides the order; people make the calls and write the appeals.",
      rows: [
        { task: "Daily priorities", ai: "Sorts the aging report by value, age and each payer's filing deadline, and builds the day's call list.", human: "Calls the payers, finds out what's missing, and notes every call on the claim." },
        { task: "Appeals", ai: "Drafts the appeal letter from your clinical notes and the denial reason.", human: "Edits it, adds the right records, and sends it. Nothing goes out unread." },
      ],
    },
    faqFirstGroup: "About AR recovery",
    faqMore: [
      {
        name: "Old claims",
        items: [
          { title: "What's the oldest claim you can still recover?", text: "It depends on each payer's timely filing limit and appeal rules. In the free audit we go through your aging report and tell you which claims are still worth working." },
          { title: "How fast will we see money come in?", text: "Claims that only need a call or a missing attachment often pay within weeks. Appeals take longer, depending on the payer." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: true,
    layout: "a",
  };
