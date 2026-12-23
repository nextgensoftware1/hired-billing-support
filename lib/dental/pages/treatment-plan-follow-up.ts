/**
 * Treatment Plan Follow-Up  (URL: /dental/treatment-plan-follow-up)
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
    slug: "treatment-plan-follow-up",
    name: "Treatment Plan Follow-Up",
    metaTitle: "Dental Treatment Plan Follow-Up Service | HBS",
    metaDescription:
      "We work your unscheduled treatment report daily, explain coverage to patients and book them into your schedule.",
    keyword: "dental treatment plan follow-up",
    eyebrow: "Treatment plan follow-up",
    h1: "Treatment plan follow-up that gets patients back in the chair",
    intro:
      "A patient leaves with a treatment plan and says they'll call to schedule. Often they don't, not because they said no, but because nobody called them back. We work your unscheduled treatment report every day.",
    includedTitle: "Follow-up we handle",
    included: [
      "Daily unscheduled treatment review",
      "Patient calls and texts",
      "Coverage and estimate explanations",
      "Financing options shared",
      "Booking into your schedule",
    ],
    quote: {
      quote: "I'll call you to schedule.",
      by: "— Almost every patient who leaves with a treatment plan",
      text: "They mean it. Then work gets busy, the cost feels big, and nobody calls them back. The plan sits on your unscheduled treatment report, and most offices never get to it.",
    },
    dayToDay: {
      label: "Four weeks after the plan",
      heading: "What happens to a $2,400 treatment plan",
      rows: [
        { when: "At checkout", now: "The patient takes the printout and says they'll call.", withHbs: "Day 1: a thank-you text with the estimate and the office number." },
        { when: "Week 1", now: "Nobody calls. The patient worries about the cost.", withHbs: "Day 3: a call to answer cost and coverage questions, and offer times." },
        { when: "Week 4", now: "The plan is forgotten on the unscheduled treatment report.", withHbs: "Day 30: a last call. If they're not ready, the reason is noted for your team." },
        { when: "November", now: "The patient's unused benefits are about to expire, and nobody tells them.", withHbs: "Patients with open treatment hear from us before their maximum resets." },
      ],
    },
    centrepiece: {
      id: "treatment-rhythm",
      label: "The follow-up rhythm",
      heading: "How we stay in touch until they decide",
      white: true,
    },
    stats: {
      heading: "Follow-up, by the numbers",
      items: [
        { value: "100%", label: "of unscheduled treatment reviewed every business day" },
        { value: "4", label: "calls and texts over 30 days, on a schedule you approve" },
        { value: "30 days", label: "of follow-up before a plan is marked undecided" },
      ],
      note: "Our standard for every HBS dental client.",
    },
    checklist: {
      label: "Behind the calls",
      heading: "What we do each day",
      items: [
        { title: "Daily report review", text: "Unscheduled and partly scheduled treatment pulled from your software every day." },
        { title: "Priority order", text: "Urgent and high-value treatment first, then everything else." },
        { title: "Patient outreach", text: "Calls and texts in your practice's name, on a set schedule." },
        { title: "Coverage explained", text: "The insurance estimate explained in plain words, using the verified benefits." },
        { title: "Maximum timing", text: "Patients reminded when their annual maximum is about to reset." },
        { title: "Financing options", text: "We share the payment and financing options your office offers." },
        { title: "Booking", text: "Appointments booked straight into your schedule." },
        { title: "Notes for your team", text: "Every conversation noted, so your team knows what the patient said." },
      ],
    },
    proof: [{ kind: "ruth", label: "A dentist on working with us", text: "Watch Dr. Ruth talk about the support her office gets from HBS." }],
    faq: {
      heading: "Treatment follow-up questions",
      items: [
        { title: "Will you pressure our patients?", text: "No. We remind, explain and book. Clinical questions go back to your team." },
        { title: "How many times do you contact a patient?", text: "Usually three or four times over a few weeks, on a schedule you approve." },
        { title: "Can you explain insurance estimates?", text: "Yes, using the verified benefits in the patient's chart." },
        { title: "Do you run end-of-year campaigns?", text: "Yes. October to December is when reminders about unused benefits work best." },
      ],
    },
    related: { heading: "Works well with", links: [links.frontDesk, links.verification, links.billing] },
    cta: { heading: "Turn plans on paper into booked appointments.", text: "The free audit counts the unscheduled treatment sitting in your software right now." },
    reviewedBy: "the HBS patient follow-up team",
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
    panel: {
      kind: "list",
      title: "A $2,400 treatment plan",
      caption: "Example follow-up. You approve the schedule and wording.",
      rows: [
        { label: "Day 1, text", value: "Estimate sent", tone: "ok" },
        { label: "Day 3, call", value: "Coverage questions answered", tone: "ok" },
        { label: "Day 10, call", value: "Financing options shared", tone: "ok" },
        { label: "Day 12", value: "Booked for November 4", tone: "ok" },
      ],
    },
    ai: {
      heading: "AI keeps the list. A person makes the call.",
      intro: "Follow-up fails when nobody keeps the list. AI keeps it, every day. People make the calls, because a treatment decision deserves a conversation.",
      rows: [
        { task: "Who to call", ai: "Pulls unscheduled treatment from your software every day and ranks it by urgency and value.", human: "Calls each patient, answers their questions, and books them." },
        { task: "Reminders", ai: "Drafts the follow-up texts from your approved wording.", human: "Checks each one, and replies personally when a patient writes back." },
      ],
    },
    faqFirstGroup: "About treatment follow-up",
    faqMore: [
      {
        name: "Talking to your patients",
        items: [
          { title: "What do you say when a patient asks a clinical question?", text: "We don't answer clinical questions. We note the question and pass it to your team, so the dentist or hygienist can call back." },
          { title: "Can we see what you said to each patient?", text: "Yes. Every call and text is noted in the patient's record in your software." },
          { title: "Do you follow up on partly scheduled treatment?", text: "Yes. Patients who booked the first visit of a plan but not the rest are on the list too." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: false,
    layout: "b",
  };
