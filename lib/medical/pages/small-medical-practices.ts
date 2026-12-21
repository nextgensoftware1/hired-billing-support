/**
 * Small practices (1–5 providers)  (URL: /medical/small-practices)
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
  "slug": "small-practices",
  "name": "Small practices (1–5 providers)",
  "metaTitle": "Medical Billing for Small Practices | HBS",
  "metaDescription": "Billing and admin support for 1–5 provider practices: a team that covers vacations and sick days, so billing never stops when one person is out.",
  "keyword": "medical billing for small practices",
  "eyebrow": "For practices with 1–5 providers",
  "h1": "When your biller is on vacation, does your billing go with her?",
  "intro": "In a small practice, one person often knows everything about billing. When she's sick, on leave or quits, claims stop and nobody knows where anything stands. We give you a team that never takes the same week off.",
  "includedTitle": "What a small practice gets",
  "included": [
    "A billing team, not one person",
    "Coverage for every day off",
    "Phones, eligibility and prior auths",
    "Monthly report you can read in five minutes",
    "No long-term contract"
  ],
  "dayToDay": {
    "label": "A small practice week",
    "heading": "What happens when one person does everything",
    "rows": [
      {
        "when": "Monday",
        "now": "The office manager answers phones, checks in patients and is meant to do billing too.",
        "withHbs": "Billing, eligibility and prior auths move to us. She runs the front desk."
      },
      {
        "when": "Biller's vacation",
        "now": "Claims stop for two weeks, then go out in a rush with mistakes.",
        "withHbs": "Claims go out every business day. Someone always covers."
      },
      {
        "when": "End of month",
        "now": "The doctor asks how collections went. Nobody's sure.",
        "withHbs": "A one-page report: collections, AR, denials and what we're doing about them."
      },
      {
        "when": "A denial letter",
        "now": "It goes in a pile because nobody knows how to appeal it.",
        "withHbs": "Denials are worked within days, and appeals are written and tracked."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One person or a team",
    "heading": "Doing it in-house vs working with HBS",
    "data": {
      "kind": "compare",
      "a": "One in-house biller",
      "b": "HBS team",
      "items": [
        {
          "label": "When she's off",
          "a": "Billing stops",
          "b": "Another trained person covers"
        },
        {
          "label": "If she leaves",
          "a": "Months to hire and train",
          "b": "No gap"
        },
        {
          "label": "Knowledge",
          "a": "In one person's head",
          "b": "Written down, in your systems"
        },
        {
          "label": "Checks",
          "a": "Nobody reviews her work",
          "b": "Every claim checked twice"
        },
        {
          "label": "Cost",
          "a": "Salary, benefits, payroll tax, training",
          "b": "One monthly cost, quoted to your volume"
        }
      ],
      "note": "Your pricing depends on volume and services. The free audit ends with a written quote."
    }
  },
  "stats": {
    "heading": "Small practices, by the numbers",
    "items": [
      {
        "value": "0",
        "label": "days without billing for vacations and sick days"
      },
      {
        "value": "2+ hrs",
        "label": "returned to each provider per day across our medical clients"
      },
      {
        "value": "+27%",
        "label": "average monthly collections across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Your back office",
    "heading": "Everything one overworked person used to do",
    "items": [
      {
        "title": "Billing",
        "text": "Charge entry, claims, posting and follow-up."
      },
      {
        "title": "Eligibility",
        "text": "Coverage checked before every visit."
      },
      {
        "title": "Prior authorizations",
        "text": "Requested and tracked to approval."
      },
      {
        "title": "Phones",
        "text": "Overflow calls, scheduling and reminders, if you want them."
      },
      {
        "title": "Credentialing",
        "text": "New providers and revalidations handled."
      },
      {
        "title": "Reporting",
        "text": "One clear monthly report and a short call."
      }
    ]
  },
  "proof": [
    {
      "kind": "quote",
      "quote": "…truly felt like an extension of my own staff.",
      "name": "Dr. Afreen Sheikh, MD",
      "role": "Sheikh Internal Medicine"
    }
  ],
  "faq": {
    "heading": "Small practice questions",
    "items": [
      {
        "title": "Are we too small for you?",
        "text": "No. Many of our clients are solo and two-provider practices."
      },
      {
        "title": "Will we still have someone we can call?",
        "text": "Yes. You have named contacts who know your practice."
      },
      {
        "title": "What if we already have a biller?",
        "text": "We can support her: cover time off, take the AR backlog, or handle prior auths."
      },
      {
        "title": "Is there a long-term contract?",
        "text": "No. You stay because it works."
      }
    ]
  },
  "related": {
    "heading": "Most-used by small practices",
    "links": [
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "Virtual Medical Assistants",
        "href": "/medical/virtual-medical-assistants"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Stop depending on one person.",
    "text": "The free audit shows where your billing stands today, and what a team would change."
  },
  "reviewedBy": "the HBS small practice team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "This week at a 2-provider clinic",
    "caption": "Example week. The office biller is on vacation.",
    "rows": [
      {
        "label": "Claims sent",
        "value": "Every business day",
        "tone": "ok"
      },
      {
        "label": "Eligibility",
        "value": "All visits checked",
        "tone": "ok"
      },
      {
        "label": "Denials worked",
        "value": "7 of 7",
        "tone": "ok"
      },
      {
        "label": "Billing paused",
        "value": "No",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "A small team, with AI doing the repetitive part",
    "intro": "AI does the checking and sorting. People who know your practice do the rest.",
    "rows": [
      {
        "task": "Daily claims",
        "ai": "Checks every claim for missing information before it goes out.",
        "human": "A biller fixes problems and sends the claims."
      },
      {
        "task": "Monthly report",
        "ai": "Pulls collections, AR and denial figures.",
        "human": "Explains what changed and what we're doing about it, on a short call."
      }
    ]
  },
  "faqFirstGroup": "About working with us",
  "faqMore": [
    {
      "name": "Getting started",
      "items": [
        {
          "title": "How long does set-up take?",
          "text": "Most practices are live in 10–14 business days."
        },
        {
          "title": "Do we need new software?",
          "text": "No. We work in the EHR and clearinghouse you already use."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
