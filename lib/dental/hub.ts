import { links } from "./links";
import { STATS_NOTE, type DayRow, type Item, type Stat } from "./types";

/** Dr. Ruth's video testimonial. Fill these in once the video is on YouTube. */
export const ruthVideo = {
  youtubeId: "0mM4hwv9PZw",
  src: "/pricing/Dr_Parkin_casestudy.mp4",
  poster: "/pricing/Ruth_fullposter.jpeg",
  captions: "/pricing/Dr_Parkin_casestudy.vtt",
  title: "Dr. Ruth on working with Hired Billing Support",
  description: "Dr. Ruth Parkin-Edwin, DMD, MS, talks about the billing and front-desk support her practice gets from HBS.",
  thumbnail: "/pricing/Ruth_fullposter.jpeg",
  uploadDate: "", // ISO date, e.g. "2026-12-20"
  duration: "", // ISO 8601, e.g. "PT1M45S"
  durationLabel: "Full video",
  quote: "The support they gave me is priceless. You won't find it anywhere else.", // replace with her exact words
  name: "Dr. Ruth Parkin-Edwin, DMD, MS",
  practice: "Edwin Dental Specialists",
  whatWeDo: "What HBS took over: insurance verification, claims and AR follow-up.",
  /** Dr. Ruth's results with HBS. Fill in the period they cover. */
  results: [
    { value: "$1.2M", label: "in unpaid claims recovered from her AR", short: "recovered from AR" },
    { value: "$700K", label: "saved on staffing", short: "saved on staffing" },
    { value: "+30%", label: "more patients", short: "more patients" },
  ],
  resultsNote: "Dr. Ruth's practice. Results from HBS support.",
  transcript:
    "HBS costs approximately 50–60% less than the comparable in-house staffing option we evaluated. " +
    "Working with HBS is super easy. They learned our workflow and work closely with our office. " +
    "Although they are remote, the day-to-day experience feels like they are in-house all the time. " +
    "When HBS came on board, our accounts receivable balance was over $1.2 million, with more than 1,400 claims requiring follow-up. " +
    "We are now down to approximately 100 claims, all from the current month, and the HBS team responds to claim-related issues within 48 hours. " +
    "HBS sends monthly reports covering collections, outstanding claims and items needing attention. " +
    "They feel like an extension of our in-office crew.",
};

export const hub = {
  metaTitle: "Dental Billing & Front Desk Support Services | HBS",
  metaDescription:
    "Remote dental billing, insurance verification and front-desk support that works inside your practice software. 50–60% less than hiring in-house.",
  eyebrow: "For dental offices",
  h1: "Your front desk is on hold with an insurance company. Again.",
  meanwhile: [
    { icon: "call", text: "A new patient's call goes to voicemail." },
    { icon: "chair", text: "The patient in the chair waits on a benefits answer." },
    { icon: "report", text: "Last month's aging report still hasn't been opened." },
  ] as { icon: "call" | "chair" | "report"; text: string }[],
  introStrong:
    "We've worked inside dental offices long enough to know this isn't a people problem. It's too much work for too few hands, and that's the part we take off your plate.",
  stickyNote: [
    "Verify 14 patients for tomorrow",
    "Call back 3 new patients from lunch",
    "Find out why the crown claim was denied",
    "Fill Thursday's open hygiene slots",
    "Work the 90+ day claims (again next week)",
  ],
  day: {
    label: "A normal day in your office",
    heading: "You already know how this goes.",
    rows: [
      { when: "7:45 am", now: "Your first patient is here. Nobody checked their benefits, so your front desk calls the payer and waits on hold while the patient waits in the lobby.", withHbs: "Tomorrow's schedule was verified yesterday afternoon: maximums, frequencies, waiting periods, missing-tooth clauses. Notes are already in your software." },
      { when: "10:20 am", now: "The phone rings during check-in. It's a new patient. Nobody picks up, so they call the next office on Google.", withHbs: "Overflow calls roll to our team. We answer in your practice's name, book the appointment and collect insurance details." },
      { when: "12:30 pm", now: "Lunch. The phones go to voicemail. Recall calls, no-show follow-ups and reactivation calls get pushed to tomorrow, again.", withHbs: "We cover lunch and work your recall list every day, so open hygiene slots get filled before they become empty chairs." },
      { when: "2:15 pm", now: "A crown claim comes back denied: missing X-ray and narrative. It goes into a pile. Three weeks later it's past timely filing.", withHbs: "Claims go out with attachments and narratives the first time. If one is denied, we fix and resubmit it, or write the appeal, that week." },
      { when: "4:00 pm", now: "A patient leaves with a $2,400 treatment plan and says \"I'll call to schedule.\" They never do, and nobody follows up.", withHbs: "We review your unscheduled treatment report daily, call patients, explain their coverage and get them booked." },
      { when: "5:30 pm", now: "The doctor looks at production: a great month. Then at the bank account, and it doesn't match. Nobody can explain the gap.", withHbs: "Every month you get one simple report: production vs. collections, what's stuck in AR and why, and what we did about it." },
    ] as DayRow[],
  },
  stats: {
    heading: "What dental offices get with HBS",
    items: [
      { value: "HBS", label: "dental offices supported" },
      { value: "HBS", label: "recovered for dental clients" },
      { value: "HBS", label: "clean claim rate on first submission" },
      { value: "HBS", label: "average time from treatment to payment" },
    ] as Stat[],
    note: STATS_NOTE,
  },
  reframe: {
    heading: "Hiring one more person won't fix this.",
    text: "One new hire still takes lunch, calls in sick and quits after six months. Then you're training again. The gap isn't one person. It's a missing layer of support behind your front desk.",
    points: [
      "We log into your software",
      "We follow your office's way of doing things",
      "We report to your office manager, in your chat or email",
      "We don't replace your team. We take the backlog off them.",
    ],
  },
  services: {
    label: "What we take over",
    heading: "If your team has said this, we can help.",
    sub: "Start with one problem, or hand us the whole back office. Each card opens a page that explains exactly how we handle it.",
    items: [
      { said: "I've been on hold for half an hour just to check one patient's benefits.", link: links.verification },
      { said: "We sent the claim. I have no idea if it was paid, pending or denied.", link: links.billing },
      { said: "The 90-day column keeps growing and nobody has time to call on it.", link: links.ar },
      { said: "We just write off the PPO difference. Is that even right?", link: links.ppo },
      { said: "We missed four new-patient calls during the lunch rush.", link: links.frontDesk },
      { said: "Half our treatment plans never get scheduled.", link: links.treatment },
    ],
  },
  /**
   * FAQ. Answers in [brackets] need a real fact before launch.
   * Kept as visible text on the page (in <details>), which Google reads.
   */
  faq: {
    heading: "Questions dentists ask us",
    groups: [
      {
        name: "Getting started",
        items: [
          { title: "What does HBS do for a dental practice?", text: "We're a remote billing and front-desk team that works inside your practice software. We verify insurance, send and follow up claims, post payments, recover unpaid AR, check PPO payments, and handle overflow, recall and treatment-plan calls. You can hand us one job or the whole back office." },
          { title: "Can we start with just one service?", text: "Yes. Most offices start with the problem that hurts most, often insurance verification or old AR, and add more once they see it working." },
          { title: "How quickly can you start?", text: "It starts with a free audit, then access to your software, a signed BAA, and a short call to learn how your office works. Your start date is confirmed in your proposal." },
          { title: "Do we have to change our software?", text: "No. We work inside the system you already use, including Dentrix, Eaglesoft, Open Dental, Curve, Denticon and CareStack." },
        ],
      },
      {
        name: "Working with us",
        items: [
          { title: "Will my team feel replaced?", text: "No. We take the hold time, the follow-up calls and the backlog, so your team can spend their day with the patients in front of them." },
          { title: "Who will we talk to, and how?", text: "You get one named point of contact who knows your office. The phone, email and response-time expectations are agreed before work begins." },
          { title: "Where is your team, and what hours do you work?", text: "The team works with your office schedule and time zone. Exact coverage hours are confirmed before work begins." },
          { title: "How will we know what you're doing?", text: "Every task is noted in your software, and you get a monthly report: claims sent and paid, AR by age, denials and why, calls answered and appointments booked." },
        ],
      },
      {
        name: "Cost and contracts",
        items: [
          { title: "How much does it cost?", text: "It depends on which services you need and the size of your office. Most practices pay 50–60% less than hiring in-house. The free audit ends with a written quote; see our pricing page for typical plans." },
          { title: "Is there a long-term contract?", text: "Contract terms and the notice period are written in your proposal before work begins." },
        ],
      },
      {
        name: "Security and AI",
        items: [
          { title: "Is HBS HIPAA compliant? Will you sign a BAA?", text: "Yes. We sign a business associate agreement before we see any patient information, and every team member is trained in HIPAA." },
          { title: "How do you use AI?", text: "AI does the first pass: reading portals and EOBs, checking claims for missing attachments, and sorting the aging report. A trained person checks its work, makes every decision and talks to every patient and payer." },
          { title: "What happens to our data if we stop working together?", text: "Your data never leaves your practice software. When we stop, your access is removed and nothing is kept on our side." },
        ],
      },
    ],
  },
  /**
   * AI with humans. CONFIRM BEFORE LAUNCH: every line must describe what HBS
   * really does today, including which tools are used and that each one is
   * covered by a BAA. Remove any row that isn't true yet.
   */
  ai: {
    heading: "AI does the first pass. A person does the rest.",
    intro:
      "We use AI where it's fast and reliable: reading, sorting and checking. Every call, every decision and everything that leaves your office goes through a trained person who knows dental billing.",
    rows: [
      { task: "Insurance verification", ai: "Reads payer portals and benefit documents, and drafts the breakdown for the chart.", human: "Calls the payer for anything missing, like frequency history, and signs off the note." },
      { task: "Claims", ai: "Checks every claim against your notes and the payer's rules for missing X-rays, narratives or codes.", human: "Fixes what's flagged, attaches what's needed, and sends the claim." },
      { task: "Payments", ai: "Reads ERAs and EOBs and compares each payment with your contracted fee.", human: "Confirms each underpayment before it goes back to the payer." },
      { task: "Unpaid claims", ai: "Sorts the aging report by value, age and filing deadline, every day.", human: "Calls the payers, corrects claims and writes the appeals." },
      { task: "Patient calls", ai: "Writes up call notes and reminds us who's due a callback.", human: "Answers every call. Patients always talk to a person." },
    ],
    privacy: "Patient data stays inside HIPAA-compliant systems covered by a signed BAA. AI tools never train on your patients' information.",
  },
  cta: {
    heading: "Find out where your office is losing time and money.",
    text: "Our free audit looks at your AR, claims and front-desk workload and shows exactly what we can take over. Ready already? Hire your team now.",
  },
};
