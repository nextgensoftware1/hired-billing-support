import type { Item } from "./types";

/**
 * Per-page design extras for the 11 sub-pages: the animated hero panel, the
 * "AI with humans" rows, the extra FAQ groups, and how each page is laid out.
 *
 * CONFIRM BEFORE LAUNCH: every AI row must describe what HBS really does today,
 * with tools covered by a signed BAA. Remove any row that isn't true yet.
 */

export type PanelRow = { label: string; value: string; tone?: "ok" | "bad" | "plain" };
export type HeroPanel =
  | { kind: "list"; title: string; caption: string; rows: PanelRow[] }
  | { kind: "bars"; title: string; caption: string; bars: { label: string; before: number; after: number }[] };

export type AiRow = { task: string; ai: string; human: string };

export type Extras = {
  panel: HeroPanel;
  ai: { heading: string; intro: string; rows: AiRow[] };
  /** Extra FAQ groups. The page's existing four questions become the first group. */
  faqFirstGroup: string;
  faqMore: { name: string; items: Item[] }[];
  dayStyle: "tabs" | "rows";
  proofStrip: boolean;
  layout: "a" | "b";
};

export const extras: Record<string, Extras> = {
  /* ------------------------------ services ------------------------------ */
  "insurance-verification": {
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
  },

  billing: {
    panel: {
      kind: "list",
      title: "Claim for a crown on #30",
      caption: "Every claim is checked before it goes out. Example claim.",
      rows: [
        { label: "Code D2740", value: "Matches the notes", tone: "ok" },
        { label: "Pre-op X-ray", value: "Attached", tone: "ok" },
        { label: "Narrative", value: "Attached", tone: "ok" },
        { label: "Date of prior crown", value: "Added", tone: "ok" },
        { label: "Status", value: "Sent Tuesday morning", tone: "ok" },
      ],
    },
    ai: {
      heading: "Two checks on every claim: one fast, one human",
      intro: "A missed attachment costs weeks. AI checks every claim against your notes and the payer's rules; your biller fixes what it finds and sends the claim.",
      rows: [
        { task: "Before sending", ai: "Checks each claim against your clinical notes and the payer's rules for missing X-rays, narratives or mismatched codes.", human: "Fixes what was flagged, asks your team when a note is unclear, and sends the claim." },
        { task: "Payments", ai: "Reads ERAs and matches each payment to the right procedure.", human: "Posts adjustments, sorts out anything that doesn't match, and sends secondary claims." },
      ],
    },
    faqFirstGroup: "About billing and claims",
    faqMore: [
      {
        name: "Day to day",
        items: [
          { title: "How do we know a claim went out?", text: "Every claim is sent from your own software, so you can see its status there at any time. The monthly report lists what was sent, paid and denied." },
          { title: "What happens when a claim is rejected by the clearinghouse?", text: "We fix it and resend it the same day. Rejections never reach the payer, so they don't count as denials." },
          { title: "Can you bill for more than one provider?", text: "Yes. We bill for every provider in the practice, including associates and hygienists." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "b",
  },

  "ar-denial-management": {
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
          { title: "Do you charge for claims you can't recover?", text: "[State your pricing for AR clean-up projects.]" },
          { title: "How fast will we see money come in?", text: "Claims that only need a call or a missing attachment often pay within weeks. Appeals take longer, depending on the payer." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: true,
    layout: "a",
  },

  "ppo-fee-schedule-review": {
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
          { title: "How long does the first review take?", text: "[State the typical time, e.g. X weeks from receiving your fee schedules.]" },
          { title: "Should we drop a PPO that pays badly?", text: "That's your decision. We show you what each plan really pays and how many of your patients use it, so you can decide with numbers." },
          { title: "Do you look at write-offs too?", text: "Yes. We check that adjustments were posted for the right amount, not just whatever balance was left." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "b",
  },

  "front-desk-support": {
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
          { title: "Which phone systems do you work with?", text: "[List the phone systems you support.] Most systems can forward overflow and lunch calls without new equipment." },
          { title: "Can we choose which calls come to you?", text: "Yes. Some offices send only overflow, others lunch and after-hours too. You can change it at any time." },
          { title: "How do you know our scheduling rules?", text: "We write them down with your office manager before we start: provider preferences, procedure lengths and who can be double-booked." },
        ],
      },
    ],
    dayStyle: "tabs",
    proofStrip: true,
    layout: "a",
  },

  "treatment-plan-follow-up": {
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
  },

  /* ------------------------------ practices ----------------------------- */
  "general-family": {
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
  },

  pediatric: {
    panel: {
      kind: "list",
      title: "One family, two plans",
      caption: "Example family, checked before the visit.",
      rows: [
        { label: "Primary plan", value: "Dad's, by the birthday rule", tone: "ok" },
        { label: "Youngest, Medicaid", value: "Eligible this month", tone: "ok" },
        { label: "Fluoride, age 15", value: "Over the age limit, parents told", tone: "bad" },
        { label: "Next recall", value: "Booked over school break", tone: "ok" },
      ],
    },
    ai: {
      heading: "Fewer surprises for parents",
      intro: "Kids' coverage changes often. AI watches for the changes; a person checks them and talks to the parents.",
      rows: [
        { task: "Before the visit", ai: "Flags procedures on tomorrow's schedule that may be past a plan's age limit.", human: "Checks the plan and tells the parents before they arrive." },
        { task: "Eligibility", ai: "Re-checks Medicaid and CHIP eligibility for every child on the schedule.", human: "Follows up on any change and updates the chart." },
      ],
    },
    faqFirstGroup: "About pediatric billing",
    faqMore: [
      {
        name: "Parents and plans",
        items: [
          { title: "Who explains the bill to parents?", text: "We can, in your office's name, or we prepare the details for your front desk to explain." },
          { title: "Do you handle guardianship and custody changes?", text: "Yes. We keep the subscriber and guardian details in your software up to date as families tell you." },
        ],
      },
    ],
    dayStyle: "rows",
    proofStrip: false,
    layout: "a",
  },

  orthodontics: {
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
  },

  "oral-surgery-periodontics": {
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
  },

  dso: {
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
  },
};
