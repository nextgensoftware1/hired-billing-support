/**
 * PPO Fee Schedule Review  (URL: /dental/ppo-fee-schedule-review)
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
    slug: "ppo-fee-schedule-review",
    name: "PPO Fee Schedule Review",
    metaTitle: "PPO Fee Schedule Review for Dental Offices | HBS",
    metaDescription:
      "Find PPO underpayments, fix outdated fee schedules in your PMS and stop writing off money your practice is owed.",
    keyword: "dental PPO fee schedule review",
    eyebrow: "PPO fee schedules & underpayments",
    h1: "PPO fee schedule review: stop writing off money you're owed",
    intro:
      "Most offices post the PPO write-off and move on. But fee schedules in the software are often out of date, payers sometimes pay below the contracted rate, and downgrades slip through. We check what you were paid against what you agreed to.",
    includedTitle: "What the review covers",
    included: [
      "Fee schedules loaded correctly in your PMS",
      "Payments checked against contract rates",
      "Underpayments flagged and appealed",
      "Downgrade review",
      "Annual PPO participation review",
    ],
    dayToDay: {
      label: "Why nobody catches it",
      heading: "How PPO money goes missing, one EOB at a time",
      rows: [
        { when: "Posting an EOB", now: "The payment is posted and the difference is written off automatically.", withHbs: "Each payment is compared with the contracted fee for that code first." },
        { when: "An underpayment", now: "A crown is paid $43.50 short. It looks like a normal write-off, so nobody sees it.", withHbs: "It's flagged and sent back to the payer with your fee schedule." },
        { when: "January", now: "The fee schedules in your PMS are two years old, so estimates and write-offs are both wrong.", withHbs: "Current contracted fees are loaded for every PPO you're in." },
        { when: "Contract renewal", now: "Nobody knows which PPOs pay well and which barely cover the chair time.", withHbs: "A report of what each plan pays for your most common procedures." },
      ],
    },
    centrepiece: {
      id: "ppo-example",
      label: "One crown, five numbers",
      heading: "Where PPO underpayments hide",
      white: true,
    },
    stats: {
      heading: "The PPO review, by the numbers",
      items: [
        { value: "100%", label: "of EOB lines compared with your contracted fee" },
        { value: "8", label: "checks for every PPO plan you're in" },
        { value: "$43.50", label: "the kind of underpayment we catch on a single crown" },
      ],
      note: "$43.50 is an example. Other figures: our standard for every client.",
    },
    checklist: {
      label: "The review",
      heading: "What we check, plan by plan",
      items: [
        { title: "Fee schedule set-up", text: "Current contracted fees loaded for each PPO in your practice software." },
        { title: "Payment checks", text: "Each EOB compared with the contracted amount for that code." },
        { title: "Underpayment appeals", text: "Payments below the contract rate sent back to the payer with the fee schedule." },
        { title: "Downgrade review", text: "Alternate benefits and downgrades checked against the plan's actual rules." },
        { title: "Write-off accuracy", text: "Adjustments posted for the right amount, not just whatever was left." },
        { title: "Payer comparison", text: "A simple report of what each PPO pays for your most common procedures." },
        { title: "Renewal preparation", text: "The data you need when a contract is up for renewal or renegotiation." },
        { title: "Credentialing follow-through", text: "New dentists added to each plan so their claims aren't paid out of network." },
      ],
    },
    proof: [{ kind: "cost", heading: "than an in-house billing specialist", text: "And the review usually finds money you weren't collecting." }],
    faq: {
      heading: "PPO questions",
      items: [
        { title: "Can you negotiate higher PPO fees for us?", text: "We prepare the data and the request. The payer decides, but you go into the conversation knowing your numbers." },
        { title: "Do you need our PPO contracts?", text: "Yes, or the fee schedules from each payer. We can help you request them if you don't have copies." },
        { title: "Is this a one-time project?", text: "It can be. Most offices keep the payment checks running monthly." },
        { title: "Will this change what patients pay?", text: "Only if estimates were wrong before. Correct fee schedules make patient estimates more accurate." },
      ],
    },
    related: { heading: "Related to PPO revenue", links: [links.ar, links.billing, links.verification] },
    cta: { heading: "Find out what your PPOs really pay you.", text: "The free audit compares a sample of your EOBs with your contracted fees and shows where payments fall short." },
    reviewedBy: "the HBS PPO review team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "One EOB, checked line by line",
      caption: "Example with made-up figures.",
      rows: [
        { label: "Your fee", value: "$1,250.00", tone: "plain" },
        { label: "Contracted fee", value: "$865.00", tone: "plain" },
        { label: "Plan should pay 50%", value: "$432.50", tone: "plain" },
        { label: "Plan paid", value: "$389.00", tone: "bad" },
        { label: "Sent back to the payer", value: "$43.50", tone: "ok" },
      ],
    },
    ai: {
      heading: "Every EOB compared. Every underpayment confirmed.",
      intro: "No person can check every EOB line by hand. AI can. Then a person confirms each underpayment before anything goes back to the payer.",
      rows: [
        { task: "Payment checks", ai: "Compares every line of every EOB with your contracted fee for that code.", human: "Confirms each underpayment is real before anything is sent back to the payer." },
        { task: "Plan review", ai: "Summarizes what each PPO pays for your most common procedures.", human: "Walks you through it and prepares the numbers for contract renewals." },
      ],
    },
    faqFirstGroup: "About the PPO review",
    faqMore: [
      {
        name: "What you'll get",
        items: [
          { title: "Should we drop a PPO that pays badly?", text: "That's your decision. We show you what each plan really pays and how many of your patients use it, so you can decide with numbers." },
          { title: "Do you look at write-offs too?", text: "Yes. We check that adjustments were posted for the right amount, not just whatever balance was left." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "b",
  };
