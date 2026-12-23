/**
 * Calls & Front Desk Support  (URL: /dental/front-desk-support)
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
    slug: "front-desk-support",
    name: "Calls & Front Desk Support",
    metaTitle: "Virtual Dental Receptionist & Call Support | HBS",
    metaDescription:
      "Overflow and lunch calls answered in your practice's name, plus recall, confirmations, no-show and balance calls.",
    keyword: "virtual dental receptionist",
    eyebrow: "Virtual dental front desk",
    h1: "A virtual dental front desk, so no new patient hits voicemail",
    intro:
      "New patients call once. If nobody answers, they call the next office. We answer overflow and lunch calls in your practice's name, and make the calls your team never gets to: recall, confirmations, no-shows and balances.",
    includedTitle: "Calls we cover",
    included: [
      "Overflow and lunch call cover",
      "New patient booking",
      "Recall and reactivation",
      "Confirmations and no-show follow-up",
      "Patient balance calls",
    ],
    dayToDay: {
      label: "What happens to calls today",
      heading: "Where the phone loses you patients",
      rows: [
        { when: "8:05 am", now: "The phone rings during check-in. A new patient with a toothache goes to voicemail and calls the next office.", withHbs: "Overflow rolls to us. We answer as your office and book them for 10:30." },
        { when: "12:30 pm", now: "Lunch. The phones are off for an hour, the busiest hour for calls.", withHbs: "We cover lunch and book appointments straight into your schedule." },
        { when: "2:00 pm", now: "The recall list hasn't been touched for weeks, and hygiene has open slots next week.", withHbs: "Overdue patients are called and texted every day." },
        { when: "4:30 pm", now: "This morning's no-show still hasn't been called.", withHbs: "No-shows are called the same day and rebooked." },
      ],
    },
    centrepiece: {
      id: "frontdesk-log",
      label: "A day with us on the phones",
      heading: "One Tuesday, handled",
    },
    stats: {
      heading: "Calls, by the numbers",
      items: [
        { value: "+30%", label: "more patients at Dr. Ruth's practice" },
        { value: "100%", label: "of calls answered by a person, never a bot" },
        { value: "8", label: "kinds of calls we handle, from overflow to balances" },
      ],
      note: "+30%: Dr. Ruth's practice, results with HBS. Other figures: our standard for every client.",
    },
    checklist: {
      label: "Inbound and outbound",
      heading: "Every call your team doesn't have time for",
      items: [
        { title: "Overflow calls", text: "When your lines are busy, calls roll to us and we answer as your office." },
        { title: "Lunch and after-hours cover", text: "Calls answered while your team is away." },
        { title: "New patient booking", text: "Booked into your schedule, with insurance details taken for verification." },
        { title: "Recall", text: "Patients due for hygiene called, texted and booked." },
        { title: "Confirmations", text: "Tomorrow's patients confirmed so gaps can be filled early." },
        { title: "No-show follow-up", text: "Missed appointments called the same day and rebooked." },
        { title: "Reactivation", text: "Patients who haven't been in for 12–18 months contacted." },
        { title: "Balance calls", text: "Friendly reminders about balances, with payment links if you use them." },
      ],
    },
    steps: {
      heading: "Getting set up",
      items: [
        { title: "We learn your office", text: "Scripts, scheduling rules and how you like patients greeted." },
        { title: "We connect to your phones", text: "Overflow and lunch forwarding set up with your phone provider." },
        { title: "We work your lists", text: "Recall, confirmations and no-shows, daily." },
        { title: "We report", text: "Calls answered, appointments booked, patients reached." },
      ],
    },
    proof: [
      { kind: "ruth", label: "Hear it from a dentist", text: "Dr. Ruth's office uses HBS behind its front desk." },
      { kind: "cost", heading: "than adding another receptionist", text: "No training, no turnover, and someone answers when your team is at lunch." },
    ],
    faq: {
      heading: "Phone and front desk questions",
      items: [
        { title: "Will patients know they're talking to an outside team?", text: "We answer in your practice's name and follow your scripts. Patients hear a helpful voice from your office." },
        { title: "Can you book directly into our schedule?", text: "Yes, following your scheduling rules for each provider and procedure." },
        { title: "Do we need new phone equipment?", text: "Usually not. Most phone systems can forward overflow calls." },
      ],
    },
    related: { heading: "More help for your front desk", links: [links.treatment, links.verification, links.billing] },
    cta: { heading: "Stop sending new patients to voicemail.", text: "The free audit looks at your missed calls and overdue recall list. Or hire us now and we'll start covering lunch next week." },
    reviewedBy: "the HBS front desk team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "Calls handled today",
      caption: "An example day. Your scripts, your scheduling rules.",
      rows: [
        { label: "8:05 am, new patient", value: "Booked for 10:30", tone: "ok" },
        { label: "12:15 pm, lunch cover", value: "5 calls, 3 booked", tone: "ok" },
        { label: "2:30 pm, recall list", value: "7 patients booked", tone: "ok" },
        { label: "4:10 pm, no-show", value: "Rebooked for next week", tone: "ok" },
      ],
    },
    ai: {
      heading: "A person on every call. AI on the paperwork.",
      intro: "Your patients never talk to a bot. AI handles the notes and lists behind the scenes, so the person on the phone has everything in front of them.",
      rows: [
        { task: "Phone calls", ai: "Writes up the call notes and reminds us who's due a callback.", human: "Answers every call in your practice's name. Patients always talk to a person." },
        { task: "Daily lists", ai: "Builds the recall, confirmation and no-show lists from your schedule.", human: "Calls, texts and books each patient into the right slot." },
      ],
    },
    faqFirstGroup: "About phone and front desk support",
    faqMore: [
      {
        name: "Setting it up",
        items: [
          { title: "Can we choose which calls come to you?", text: "Yes. Some offices send only overflow, others lunch and after-hours too. You can change it at any time." },
          { title: "How do you know our scheduling rules?", text: "We write them down with your office manager before we start: provider preferences, procedure lengths and who can be double-booked." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: true,
    layout: "a",
  };
