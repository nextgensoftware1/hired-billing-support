/**
 * New & start-up practices  (URL: /medical/new-practices)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx (used by Dental and Medical).
 * Text in [square brackets] needs a real fact before launch.
 */
import type { DentalPage } from "../../types";
import type { Extras } from "../../extras";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
  "kind": "practice",
  "section": "medical",
  "slug": "new-practices",
  "name": "New & start-up practices",
  "metaTitle": "Billing & Credentialing for New Medical Practices | HBS",
  "metaDescription": "Opening a practice? We set up credentialing, payer enrollment, your EHR and clearinghouse, so the first claims are paid instead of waiting months.",
  "keyword": "new medical practice billing setup",
  "eyebrow": "For new & start-up practices",
  "h1": "Opening a practice? Your first insurance payment depends on what you do now",
  "intro": "New practices rarely fail for lack of patients. They struggle because the first claims can't be paid: credentialing isn't finished, the clearinghouse isn't set up, the ERA enrollment is missing. We build the billing side before the doors open, then run it after.",
  "includedTitle": "Ready before day one",
  "included": [
    "Credentialing and CAQH set-up",
    "Medicare, Medicaid and commercial enrollment",
    "EHR, clearinghouse and ERA/EFT set-up",
    "Front desk workflows written down",
    "Billing from the first visit"
  ],
  "quote": {
    "quote": "We opened in March. The first insurance payment came in July.",
    "by": "— A common story from new practice owners",
    "text": "Credentialing often takes three to five months. When it starts late, a new practice can see patients for months without being paid by insurers."
  },
  "dayToDay": {
    "label": "The months before opening",
    "heading": "Where new practices lose the first months of revenue",
    "rows": [
      {
        "when": "6 months out",
        "now": "Credentialing hasn't started: 'we'll do it once the lease is signed'.",
        "withHbs": "Applications start as soon as the entity and NPIs exist, tracked payer by payer."
      },
      {
        "when": "2 months out",
        "now": "The EHR is chosen, but nobody has set up the clearinghouse or fee schedule.",
        "withHbs": "Practice management, clearinghouse and fee schedules are set up and tested with test claims."
      },
      {
        "when": "Opening week",
        "now": "Staff don't know how to check eligibility or collect copays.",
        "withHbs": "Front desk steps are written down, and we check eligibility for the first weeks ourselves."
      },
      {
        "when": "First month",
        "now": "Claims are rejected because ERA and EFT enrollment were never done.",
        "withHbs": "ERA and EFT enrollment is done before the first claim, so payments arrive and post."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "The launch plan",
    "heading": "From a signed lease to the first payment",
    "sub": "Every new practice gets a launch plan with dates. These are the main steps.",
    "white": true,
    "data": {
      "kind": "flow",
      "items": [
        {
          "when": "Month −6",
          "stage": "Credentialing",
          "text": "CAQH, NPIs and payer applications submitted."
        },
        {
          "when": "Month −3",
          "stage": "Enrollment",
          "text": "Medicare, Medicaid and commercial contracts followed up."
        },
        {
          "when": "Month −2",
          "stage": "Systems",
          "text": "EHR, clearinghouse, ERA and EFT set up."
        },
        {
          "when": "Month −1",
          "stage": "Test claims",
          "text": "Fee schedule loaded, claims tested end to end."
        },
        {
          "when": "Opening",
          "stage": "Billing live",
          "text": "Eligibility, claims and posting from the first visit."
        },
        {
          "when": "+90 days",
          "stage": "Steady",
          "text": "Monthly reporting and AR follow-up."
        }
      ],
      "note": "Payer timelines vary. Start credentialing as early as you can."
    }
  },
  "stats": {
    "heading": "A new practice launch, by the numbers",
    "items": [
      {
        "value": "3–5 mo",
        "label": "is how long credentialing can take, so we start early"
      },
      {
        "value": "6–8 wks",
        "label": "to billing-ready with a structured set-up"
      },
      {
        "value": "90 days",
        "label": "of close support after opening"
      }
    ],
    "note": "Typical timelines from HBS launch projects. Payer processing times vary."
  },
  "checklist": {
    "label": "Before and after opening",
    "heading": "Set up once, set up right",
    "items": [
      {
        "title": "Credentialing",
        "text": "CAQH profile, documents and every payer application."
      },
      {
        "title": "Enrollment",
        "text": "Medicare (PECOS), Medicaid and commercial plans, with follow-up."
      },
      {
        "title": "Systems",
        "text": "Practice management, clearinghouse, ERA and EFT."
      },
      {
        "title": "Fee schedule",
        "text": "Your fees loaded and checked against payer rates."
      },
      {
        "title": "Front desk",
        "text": "Eligibility, copay and intake steps written down for your staff."
      },
      {
        "title": "Billing",
        "text": "Claims, posting and follow-up from the first visit."
      }
    ]
  },
  "steps": {
    "heading": "How we start",
    "items": [
      {
        "title": "A launch call",
        "text": "We go through your opening date, providers, payers and systems."
      },
      {
        "title": "A dated plan",
        "text": "You get a launch plan with owners and dates."
      },
      {
        "title": "Weekly updates",
        "text": "Credentialing and set-up status every week until opening."
      }
    ]
  },
  "proof": [
    {
      "kind": "quote",
      "quote": "With HBS support, we scaled up without extra admin costs.",
      "name": "Dr. Layla Hassan, MD",
      "role": "Genesis Internal Medicine"
    }
  ],
  "faq": {
    "heading": "New practice questions",
    "items": [
      {
        "title": "When should we start credentialing?",
        "text": "As early as you can: ideally four to six months before opening, once the entity and NPIs exist."
      },
      {
        "title": "Can you help us choose an EHR?",
        "text": "We can tell you how billing works in the systems we use every day, so you choose with that in mind."
      },
      {
        "title": "Can we see patients before credentialing is done?",
        "text": "Sometimes, depending on the payer's rules for retroactive dates. We check each payer's policy with you."
      },
      {
        "title": "Do you stay on after opening?",
        "text": "Yes. Most practices keep us for billing and AR after the launch."
      }
    ]
  },
  "related": {
    "heading": "What comes after opening",
    "links": [
      {
        "name": "Credentialing & Payer Enrollment",
        "href": "/medical/credentialing"
      },
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      }
    ]
  },
  "cta": {
    "heading": "Open with the billing ready.",
    "text": "The free launch review looks at your opening date, providers and payers, and tells you what has to start now."
  },
  "reviewedBy": "the HBS practice launch team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Opening in 10 weeks",
    "caption": "Example launch tracker.",
    "rows": [
      {
        "label": "Medicare (PECOS)",
        "value": "Day 26 of about 45",
        "tone": "plain"
      },
      {
        "label": "Commercial plans",
        "value": "4 sent, 2 approved",
        "tone": "ok"
      },
      {
        "label": "Clearinghouse",
        "value": "Test claims passed",
        "tone": "ok"
      },
      {
        "label": "Medicaid",
        "value": "Missing document",
        "tone": "bad"
      }
    ]
  },
  "ai": {
    "heading": "Every application tracked, every gap chased",
    "intro": "AI keeps the launch plan on schedule. People talk to payers and fix problems.",
    "rows": [
      {
        "task": "Credentialing",
        "ai": "Tracks every application and flags missing documents and silent payers.",
        "human": "Calls payers, sends what's missing, and keeps your dates moving."
      },
      {
        "task": "Set-up testing",
        "ai": "Runs test claims through the clearinghouse and lists every rejection.",
        "human": "Fixes the set-up and retests until claims pass."
      }
    ]
  },
  "faqFirstGroup": "About opening a practice",
  "faqMore": [
    {
      "name": "Costs",
      "items": [
        {
          "title": "What does launch support cost?",
          "text": "Launch support is priced after the free review and confirmed in a written quote."
        },
        {
          "title": "Do we need a full-time biller from day one?",
          "text": "Usually not. Many new practices start with us and hire later, if at all."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
