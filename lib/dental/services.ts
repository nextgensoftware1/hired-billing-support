import type { DentalPage } from "./types";
import { links } from "./links";

/** The six dental service pages. Each has its own opening, centrepiece and closing. */
export const services: DentalPage[] = [
  /* ------------------------------------------------------------------ */
  {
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
  },

  /* ------------------------------------------------------------------ */
  {
    kind: "service",
    slug: "billing",
    name: "Dental Billing & Claims",
    metaTitle: "Dental Claim Submission & Payment Posting | HBS",
    metaDescription:
      "Clean dental claims sent daily with the right CDT codes, X-rays and narratives, plus ERA posting and accurate patient statements.",
    keyword: "dental claim submission",
    eyebrow: "Dental billing services",
    h1: "Dental claim submission without the missing X-rays and narratives",
    intro:
      "Most denials don't come from the payer being difficult. They come from a missing X-ray, a missing narrative, or a code that doesn't match the clinical notes. We send clean claims every day, with the right attachments, and post every payment that comes back.",
    includedTitle: "Handled every business day",
    included: [
      "Daily claim creation and submission",
      "CDT code review against notes",
      "X-rays, perio charts and narratives",
      "Pre-determinations for major work",
      "ERA/EOB payment posting",
    ],
    dayToDay: {
      label: "Where claims go wrong",
      heading: "Most denials start before the claim is sent",
      rows: [
        { when: "End of the day", now: "Claims wait until someone has a quiet afternoon, usually Friday. Payment waits too.", withHbs: "Every completed procedure is checked, and claims go out the next business day." },
        { when: "Crown claim", now: "Sent without the pre-op X-ray. It comes back denied three weeks later.", withHbs: "Attachments are checked against each procedure before the claim is sent." },
        { when: "EOB arrives", now: "The paper EOB goes in a tray. The ledger stays wrong for weeks.", withHbs: "ERAs and EOBs are posted as they come in, with adjustments recorded correctly." },
        { when: "Patient statement", now: "A patient is billed for a balance insurance already paid, and calls upset.", withHbs: "Statements go out only after insurance has paid and the ledger is right." },
      ],
    },
    centrepiece: {
      id: "billing-attachments",
      label: "Attachments",
      heading: "What each claim needs before it goes out",
      sub: "A missing X-ray or narrative is the most common reason a dental claim comes back. We check for these on every claim.",
    },
    stats: {
      heading: "Claims, by the numbers",
      items: [
        { value: "24 hrs", label: "or less from completed procedure to claim sent, on business days" },
        { value: "100%", label: "of claims checked for X-rays, narratives and codes before sending" },
        { value: "2×", label: "checks on every claim: AI first, then a person" },
      ],
      note: "Our standard for every HBS dental client.",
    },
    checklist: {
      label: "Our daily work",
      heading: "From the chair to the bank",
      items: [
        { title: "Daily claim submission", text: "Claims created and sent through your clearinghouse the same or next business day." },
        { title: "Code review", text: "CDT codes checked against the clinical notes before sending, including quadrants, surfaces and tooth numbers." },
        { title: "Attachments and narratives", text: "Radiographs, perio charts, intraoral photos and clear narratives where the payer needs them." },
        { title: "Pre-determinations", text: "Submitted for major treatment so the patient knows their portion before scheduling." },
        { title: "Secondary claims", text: "Sent as soon as the primary pays, with the primary EOB attached." },
        { title: "Payment posting", text: "ERAs and paper EOBs posted to the right procedures, with adjustments recorded correctly." },
        { title: "Rejections", text: "Clearinghouse rejections fixed and resent the same day." },
        { title: "Patient statements", text: "Accurate balances sent after insurance has paid." },
      ],
    },
    proof: [{ kind: "ruth", label: "From a dentist we work with", text: "Hear how her office stopped worrying about claims." }],
    faq: {
      heading: "Billing questions",
      items: [
        { title: "Do you code the procedures?", text: "Your clinical team documents the treatment. We review the codes against the notes and raise questions before the claim goes out." },
        { title: "Which clearinghouse do you use?", text: "The one your practice already uses. We work inside your software and accounts." },
        { title: "Do you handle patient statements?", text: "Yes, once insurance has paid and the balance is correct." },
        { title: "Can you take over billing for just one location?", text: "Yes. Many groups start with one location and add others." },
      ],
    },
    related: { heading: "Keep the money moving", links: [links.ar, links.verification, links.ppo] },
    cta: { heading: "See what's holding your claims back.", text: "Our free audit looks at your last 90 days of claims and shows where denials and delays are coming from." },
    reviewedBy: "the HBS dental billing team",
  },

  /* ------------------------------------------------------------------ */
  {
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
  },

  /* ------------------------------------------------------------------ */
  {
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
  },

  /* ------------------------------------------------------------------ */
  {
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
        { title: "What hours do you cover?", text: "Coverage hours are confirmed for your office before work begins." },
        { title: "Do we need new phone equipment?", text: "Usually not. Most phone systems can forward overflow calls." },
      ],
    },
    related: { heading: "More help for your front desk", links: [links.treatment, links.verification, links.billing] },
    cta: { heading: "Stop sending new patients to voicemail.", text: "The free audit looks at your missed calls and overdue recall list. Or hire us now and we'll start covering lunch next week." },
    reviewedBy: "the HBS front desk team",
  },

  /* ------------------------------------------------------------------ */
  {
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
  },
];
