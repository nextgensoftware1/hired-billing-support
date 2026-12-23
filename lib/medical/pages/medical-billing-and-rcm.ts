/**
 * Medical Billing & RCM  (URL: /medical/billing-rcm)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx (used by Dental and Medical).
 * Remove any unverified copy before launch.
 */
import type { DentalPage } from "../../types";
import type { Extras } from "../../extras";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
  "kind": "service",
  "section": "medical",
  "slug": "billing-rcm",
  "name": "Medical Billing & RCM",
  "metaTitle": "Medical Billing & Revenue Cycle Management | HBS",
  "metaDescription": "Outsourced medical billing that works inside your EHR: charge entry, clean claims, payment posting and follow-up, with a person checking every step.",
  "keyword": "medical billing services",
  "eyebrow": "Medical billing & RCM",
  "h1": "Medical billing that gets claims paid the first time",
  "intro": "Most practices don't have a billing problem. They have a time problem: charges entered late, claims sent in batches, and EOBs nobody has posted. We run your revenue cycle every business day, inside the EHR you already use.",
  "includedTitle": "Handled every business day",
  "included": [
    "Charge entry and claim scrubbing",
    "Daily claim submission",
    "ERA and EOB payment posting",
    "Secondary and tertiary claims",
    "Patient statements and balances"
  ],
  "quote": {
    "quote": "It's 9:47 pm and I'm still in the EHR.",
    "by": "— Too many physicians, most weeknights",
    "text": "Billing work doesn't stop when clinic ends. It moves to the evening, or it waits. Either way, claims go out late and money comes in later."
  },
  "dayToDay": {
    "label": "Where revenue slips",
    "heading": "How a visit turns into a late payment",
    "rows": [
      {
        "when": "End of clinic",
        "now": "Charges sit unsigned in the EHR until someone has time to review them.",
        "withHbs": "We check every encounter the next morning and flag anything missing for the provider."
      },
      {
        "when": "Claim day",
        "now": "Claims go out once a week, and some fail payer edits you only see days later.",
        "withHbs": "Claims are scrubbed against payer rules and sent every business day."
      },
      {
        "when": "Payment arrives",
        "now": "ERAs land in the clearinghouse and wait. The ledger is wrong for weeks.",
        "withHbs": "Payments are posted as they arrive, with denials and underpayments flagged the same day."
      },
      {
        "when": "Patient balance",
        "now": "Statements go out before the secondary has paid, and the patient calls upset.",
        "withHbs": "Statements go out only after every payer has paid and the balance is right."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "The revenue cycle",
    "heading": "Every step from visit to payment, owned",
    "sub": "These are the points where money usually stalls. Each one has a person responsible for it.",
    "data": {
      "kind": "timeline",
      "items": [
        {
          "when": "Visit",
          "what": "Eligibility",
          "text": "Coverage checked before the patient arrives.",
          "check": "Is the plan active and in-network?"
        },
        {
          "when": "Same day",
          "what": "Charge entry",
          "text": "Codes and diagnoses entered from the signed note.",
          "check": "Does every charge have a signed note?"
        },
        {
          "when": "Next day",
          "what": "Scrub & send",
          "text": "Claims checked against payer edits, then sent.",
          "check": "Will it pass the payer's edits first time?"
        },
        {
          "when": "Payment",
          "what": "Posting",
          "text": "ERAs and EOBs posted to the right line.",
          "check": "Did the payer pay what the contract says?"
        },
        {
          "when": "Day 30+",
          "what": "Follow-up",
          "text": "Unpaid claims worked before they age.",
          "check": "Why hasn't this claim paid yet?"
        }
      ]
    }
  },
  "stats": {
    "heading": "Billing, by the numbers",
    "items": [
      {
        "value": "98%",
        "label": "first-pass clean-claim rate"
      },
      {
        "value": "+27%",
        "label": "average monthly collections after onboarding"
      },
      {
        "value": "24 hrs",
        "label": "or less from signed note to claim sent, on business days"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Our daily work",
    "heading": "What our medical billers handle",
    "items": [
      {
        "title": "Charge entry",
        "text": "Codes, modifiers and diagnoses entered from the signed visit note."
      },
      {
        "title": "Claim scrubbing",
        "text": "Every claim checked against payer and NCCI edits before it goes out."
      },
      {
        "title": "Daily submission",
        "text": "Claims sent through your clearinghouse every business day."
      },
      {
        "title": "Payment posting",
        "text": "ERAs and paper EOBs posted line by line, with adjustments recorded correctly."
      },
      {
        "title": "Secondary claims",
        "text": "Sent as soon as the primary pays, with the primary EOB attached."
      },
      {
        "title": "Rejections",
        "text": "Clearinghouse rejections fixed and resent the same day."
      },
      {
        "title": "Patient statements",
        "text": "Accurate balances sent once every payer has paid."
      },
      {
        "title": "Monthly reporting",
        "text": "Collections, AR by age, denial reasons and trends, explained on a call."
      }
    ]
  },
  "proof": [
    {
      "kind": "quote",
      "quote": "With HBS support, I can finally focus on what matters most—my patients.",
      "name": "Herma Thompson, PMHNP-BC",
      "role": "Thompson Mental Health"
    }
  ],
  "faq": {
    "heading": "Medical billing questions",
    "items": [
      {
        "title": "Which EHR and billing systems do you work in?",
        "text": "athenahealth, eClinicalWorks, NextGen, AdvancedMD, Tebra (Kareo), DrChrono, Epic and Cerner, and most others. We work inside your system and your clearinghouse."
      },
      {
        "title": "Do you take a percentage of collections?",
        "text": "Billing and RCM pricing depends on your collections and practice stage. See the Pricing page for current options; the free audit ends with a written quote."
      },
      {
        "title": "How fast can you start?",
        "text": "Most practices are live within 10–14 business days of signing, after a BAA and system access."
      },
      {
        "title": "Do we lose control of our billing?",
        "text": "No. Everything happens in your own systems, so you can see every claim, payment and note at any time."
      }
    ]
  },
  "related": {
    "heading": "Keep the money moving",
    "links": [
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      },
      {
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
      },
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      }
    ]
  },
  "cta": {
    "heading": "See where your revenue is stalling.",
    "text": "Send us an AR aging summary and a denial report. The free audit shows where claims and payments are getting stuck, within five business days."
  },
  "reviewedBy": "the HBS medical billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Today's claims, before lunch",
    "caption": "Example day. Every claim is checked before it goes out.",
    "rows": [
      {
        "label": "Encounters from yesterday",
        "value": "38 reviewed",
        "tone": "ok"
      },
      {
        "label": "Missing signatures",
        "value": "2 sent to providers",
        "tone": "bad"
      },
      {
        "label": "Claims scrubbed and sent",
        "value": "36",
        "tone": "ok"
      },
      {
        "label": "ERAs posted",
        "value": "$14,280",
        "tone": "ok"
      },
      {
        "label": "Underpayments flagged",
        "value": "3 for review",
        "tone": "plain"
      }
    ]
  },
  "ai": {
    "heading": "Faster checks, human decisions",
    "intro": "AI catches the routine problems on every claim in seconds. Your biller handles anything that needs judgment, and talks to the payer.",
    "rows": [
      {
        "task": "Before sending",
        "ai": "Checks each claim against the note, payer edits and NCCI pairs for missing modifiers or mismatched codes.",
        "human": "Fixes what was flagged, asks the provider when a note is unclear, and sends the claim."
      },
      {
        "task": "Payments",
        "ai": "Matches every ERA line to the claim and compares it with your contracted rate.",
        "human": "Posts adjustments, resolves mismatches, and sends underpayments back to the payer."
      }
    ]
  },
  "faqFirstGroup": "About medical billing",
  "faqMore": [
    {
      "name": "Day to day",
      "items": [
        {
          "title": "How do we see what you're doing?",
          "text": "Every claim and payment is in your own system, and the monthly report shows collections, AR by age and denial reasons."
        },
        {
          "title": "Who talks to our patients about balances?",
          "text": "We can, in your practice's name, or we prepare the details for your front desk."
        },
        {
          "title": "Do you handle Medicare, Medicaid and commercial payers?",
          "text": "Yes, including Medicare Advantage and managed Medicaid plans."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
