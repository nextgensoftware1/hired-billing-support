/**
 * Medical main page  (URL: /medical)
 * All the words on the Medical main page live in this file.
 * Text in [square brackets] needs a real fact before launch.
 *
 * Results figures (+27%, 47 → 22 days, 98%, 2+ hours) are the ones HBS already
 * publishes on its current /medical page. Confirm they're still accurate.
 */
import type { DayRow, Item, Stat } from "../types";
import type { AiRow } from "../extras";

export const medicalHub = {
  metaTitle: "Medical Billing, RCM & Virtual Medical Assistants | HBS",
  metaDescription:
    "A remote team for medical practices: billing and RCM, coding, denials, prior auths, credentialing, MIPS and virtual medical assistants, inside your EHR.",
  h1: "It's 9:47 pm and you're still in the EHR. Again.",
  meanwhile: [
    { icon: "report", text: "Prior authorizations are waiting in a queue." },
    { icon: "call", text: "Denied claims are piling up, unworked." },
    { icon: "chair", text: "Your MA is covering three jobs at once." },
  ] as { icon: "call" | "chair" | "report"; text: string }[],
  introStrong:
    "We take the administrative work off your providers and staff: billing, authorizations, credentialing and the inbox. AI does the first pass; a trained person does the rest.",
  board: {
    title: "Practice to-do list, today",
    tasks: [
      { todo: "Clear 140 inbox messages", done: "Sorted: 6 urgent for you, the rest handled", when: "7:45 am" },
      { todo: "Submit the MRI prior auth", done: "Approved, patient booked", when: "Thu 10:15 am" },
      { todo: "Rework 18 denied claims", done: "12 corrected, 6 appealed", when: "2:40 pm" },
      { todo: "Credential Dr. Patel before March", done: "Medicare approved, 2 plans in review", when: "Mon" },
      { todo: "Post this week's ERAs", done: "Posted, 3 underpayments flagged", when: "4:30 pm" },
    ],
  },
  results: {
    who: "Across our medical clients",
    items: [
      { value: "+27%", short: "average monthly collections" },
      { value: "22 days", short: "in AR, from a 47-day baseline" },
      { value: "98%", short: "clean claims on first pass" },
      { value: "2+ hrs", short: "back per provider, per day" },
    ],
  },
  day: {
    label: "A normal day in your practice",
    heading: "You already know how this goes.",
    rows: [
      { when: "7:30 am", now: "The EHR inbox has 140 messages and clinic starts in ten minutes.", withHbs: "Your virtual MA sorted it overnight: urgent results flagged, refills ready to sign." },
      { when: "9:15 am", now: "A patient arrives for a procedure. The authorization was never submitted.", withHbs: "Authorizations were checked when the order was placed, and approved before the visit." },
      { when: "12:30 pm", now: "Lunch is spent on hold with a payer about a denied claim.", withHbs: "Denials are worked every day by reason code, with appeals written from your notes." },
      { when: "3:00 pm", now: "A new provider starts next month, and nobody has started credentialing.", withHbs: "Credentialing started the day the offer was signed, with every payer tracked weekly." },
      { when: "5:30 pm", now: "Claims from last week still haven't gone out.", withHbs: "Claims are scrubbed and sent every business day, within 24 hours of the signed note." },
      { when: "9:47 pm", now: "You're still in the EHR, finishing paperwork.", withHbs: "The administrative work was done during the day. You finish with the clinic." },
    ] as DayRow[],
  },
  services: {
    heading: "If your team has said this, we can help.",
    sub: "Start with one problem, or hand us the whole back office. Each tile opens a page that explains how we handle it.",
  },
  ai: {
    heading: "AI does the first pass. A person does the rest.",
    intro:
      "We use AI where it's fast and reliable: reading notes, sorting denials, checking claims and tracking dates. Every decision, every payer call and every patient conversation goes through a trained person.",
    rows: [
      { task: "Claims", ai: "Checks every claim against the note, payer edits and NCCI pairs before it goes out.", human: "Fixes what's flagged, asks the provider when a note is unclear, and sends the claim." },
      { task: "Coding", ai: "Reads the signed note and suggests codes with the supporting text highlighted.", human: "A certified coder decides the code and queries the provider when needed." },
      { task: "Denials", ai: "Sorts denials by reason code, value and filing deadline, and drafts appeals.", human: "Calls the payer, corrects the claim, and edits and sends every appeal." },
      { task: "Authorizations", ai: "Flags orders that need authorization and pulls the supporting records.", human: "Submits the request and follows up until there's a decision." },
      { task: "Inbox", ai: "Sorts messages and documents by type and urgency.", human: "Your virtual MA handles the routine and routes anything clinical." },
    ] as AiRow[],
    privacy: "Patient data stays inside HIPAA-compliant systems covered by a signed BAA. AI tools never train on your patients' information.",
  },
  testimonials: [
    { quote: "With HBS support, I can finally focus on what matters most—my patients.", name: "Herma Thompson, PMHNP-BC", role: "Thompson Mental Health" },
    { quote: "Their remote team is always available, accurate, and proactive.", name: "Dr. Layla Hassan, MD", role: "Genesis Internal Medicine" },
    { quote: "…truly felt like an extension of my own staff.", name: "Dr. Afreen Sheikh, MD", role: "Sheikh Internal Medicine" },
  ],
  /** Links to the current specialty and practice-type pages until the new /medical versions are built */
  // Links for the "Who we serve" section come from lib/site.ts (same lists as the Medical dropdown)
  faq: {
    heading: "Questions practices ask us",
    groups: [
      {
        name: "Getting started",
        items: [
          { title: "What does HBS do for a medical practice?", text: "We're a remote team that works inside your EHR and billing system: billing and RCM, coding and audits, AR and denials, prior authorizations, credentialing, MIPS and virtual medical assistants. Hand us one job or the whole back office." },
          { title: "How quickly can you start?", text: "Most practices are live within 10–14 business days: a free audit, a signed BAA, system access, and a short call to learn your workflows." },
          { title: "Which EHRs do you work in?", text: "athenahealth, eClinicalWorks, NextGen, AdvancedMD, Tebra (Kareo), DrChrono, Epic and Oracle Health (Cerner), and most others." },
          { title: "What does the free audit include?", text: "Send us an AR aging summary and a denial report. Within five business days you get a review of where claims and payments are stalling, and what we'd take over." },
        ],
      },
      {
        name: "Working with us",
        items: [
          { title: "Will my staff feel replaced?", text: "No. We take the backlog and the hold time, so your in-office team can focus on the patients in front of them." },
          { title: "Who will we talk to?", text: "One named point of contact who knows your practice. Phone, email and response-time expectations are agreed before work begins." },
          { title: "Where is your team, and what hours do you work?", text: "The team works with your office schedule and time zone. Exact coverage hours are confirmed before work begins." },
          { title: "How will we know what you're doing?", text: "Everything happens in your own systems, and you get a monthly report: collections, AR by age, denials by reason, authorizations and credentialing status." },
        ],
      },
      {
        name: "Cost, security and AI",
        items: [
          { title: "How much does it cost?", text: "It depends on the services and the size of your practice. Most practices pay 50–60% less than hiring in-house. The free audit ends with a written quote." },
          { title: "Is there a long-term contract?", text: "No long-term contract. The notice period is written in your proposal." },
          { title: "Are you HIPAA compliant? Will you sign a BAA?", text: "Yes. We sign a business associate agreement on every engagement, and every team member is HIPAA trained." },
          { title: "How do you use AI?", text: "AI does the first pass: reading notes, checking claims, sorting denials and tracking dates. A trained person checks its work, makes every decision, and talks to every patient and payer." },
        ],
      },
    ] as { name: string; items: Item[] }[],
  },
  cta: {
    heading: "Find out where your practice is losing time and money.",
    text: "Send us an AR aging summary and a denial report. The free audit shows where revenue is stalling and what we can take over, within five business days.",
  },
};

export type MedicalStat = Stat;
