/**
 * Dental Billing & Claims  (URL: /dental/billing)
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
  };

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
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
  };
