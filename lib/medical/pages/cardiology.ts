/**
 * Cardiology  (URL: /medical/cardiology)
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
  "slug": "cardiology",
  "name": "Cardiology",
  "metaTitle": "Cardiology Billing & Coding Services | HBS",
  "metaDescription": "Cardiology billing for office and hospital work: professional and technical components, echo, stress tests, device checks and imaging authorizations.",
  "keyword": "cardiology billing services",
  "eyebrow": "For cardiology practices",
  "h1": "Cardiology billing that knows which half of the test you did",
  "intro": "Cardiology billing splits most tests in two: the technical part and the reading. Bill the whole test when you only read it, or read it in the office without billing the technical part, and the claim is wrong either way. We sort it by site, test and payer.",
  "includedTitle": "Office, hospital and remote",
  "included": [
    "Professional and technical components",
    "Echo, stress tests, ECG and monitoring",
    "Device checks and remote monitoring",
    "Imaging prior authorizations",
    "Hospital and office claims"
  ],
  "quote": {
    "quote": "We read 40 echoes at the hospital last month. I'm not sure we billed all of them.",
    "by": "— A cardiologist, about hospital reads",
    "text": "When the work happens in two places, the billing has two halves. Hospital reads, office tests and remote device checks each need the right component, or the claim is denied or underpaid."
  },
  "dayToDay": {
    "label": "A cardiology week",
    "heading": "Where cardiology claims go wrong",
    "rows": [
      {
        "when": "Hospital reads",
        "now": "Echo interpretations done at the hospital are never captured.",
        "withHbs": "Hospital reads are reconciled weekly and billed with modifier 26."
      },
      {
        "when": "Office stress test",
        "now": "The global code is billed, but the payer wanted the components separately.",
        "withHbs": "Each test is billed the way the payer requires: global, or each component."
      },
      {
        "when": "Nuclear imaging",
        "now": "The test is done before the authorization is approved.",
        "withHbs": "Imaging authorizations are approved before scheduling is confirmed."
      },
      {
        "when": "Device checks",
        "now": "Remote monitoring periods aren't tracked, and some are never billed.",
        "withHbs": "Every monitoring period is tracked and billed when it closes."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "Where the test happens",
    "heading": "Global, professional or technical: who bills what",
    "sub": "The site of service decides which part you bill. These are the common patterns.",
    "data": {
      "kind": "compare",
      "a": "In your office",
      "b": "At the hospital",
      "even": true,
      "items": [
        {
          "label": "Echo (93306)",
          "a": "Global: you own the equipment and read it",
          "b": "Modifier 26: your reading only"
        },
        {
          "label": "ECG",
          "a": "93000: tracing and reading",
          "b": "93010: reading only"
        },
        {
          "label": "Stress test",
          "a": "Global, or 93016/93017/93018 as the payer requires",
          "b": "Your supervision and reading only"
        },
        {
          "label": "Holter / event monitor",
          "a": "Recording, scanning and reading",
          "b": "Your reading only"
        }
      ],
      "note": "Common patterns. Payer contracts and facility agreements decide the details."
    }
  },
  "stats": {
    "heading": "Cardiology billing, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of tests checked for the right component before billing"
      },
      {
        "value": "2",
        "label": "sites reconciled every week: office and hospital"
      },
      {
        "value": "98%",
        "label": "first-pass clean-claim rate across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Both halves of every test",
    "heading": "Reads, tests and devices, all accounted for",
    "items": [
      {
        "title": "Component billing",
        "text": "Professional, technical or global billed by site and payer."
      },
      {
        "title": "Hospital reads",
        "text": "Interpretations captured from hospital worklists and billed."
      },
      {
        "title": "Diagnostic testing",
        "text": "Echo, stress, ECG, Holter and event monitoring coded from the report."
      },
      {
        "title": "Device management",
        "text": "In-person and remote device checks tracked and billed per period."
      },
      {
        "title": "Imaging authorizations",
        "text": "Nuclear and other advanced imaging authorized before the test."
      },
      {
        "title": "Procedure coding",
        "text": "Cath lab and interventional procedures coded from the report."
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
    "heading": "Cardiology billing questions",
    "items": [
      {
        "title": "Can you capture reads done at the hospital?",
        "text": "Yes. We reconcile hospital worklists with your billing every week, so no interpretation is missed."
      },
      {
        "title": "Do you bill remote cardiac monitoring?",
        "text": "Yes, with each monitoring period tracked from start to billing."
      },
      {
        "title": "Do you handle imaging authorizations?",
        "text": "Yes, including tests managed by imaging benefit managers."
      },
      {
        "title": "Do you code cath lab procedures?",
        "text": "Yes, from the procedure report, with the related codes billed together."
      }
    ]
  },
  "related": {
    "heading": "Cardiology teams also use",
    "links": [
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
      },
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      }
    ]
  },
  "cta": {
    "heading": "Find the reads you never billed.",
    "text": "The free audit compares recent hospital and office work with what was billed, and shows what's missing."
  },
  "reviewedBy": "the HBS cardiology billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Tests this week",
    "caption": "Example week, checked by site.",
    "rows": [
      {
        "label": "Echo, hospital read",
        "value": "93306-26",
        "tone": "ok"
      },
      {
        "label": "Stress test, office",
        "value": "Billed by components",
        "tone": "ok"
      },
      {
        "label": "Nuclear stress",
        "value": "Waiting on authorization",
        "tone": "bad"
      },
      {
        "label": "Pacemaker, remote check",
        "value": "Period closed, billed",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Every read found, every component right",
    "intro": "AI matches tests, reports and sites. A coder decides how each one is billed.",
    "rows": [
      {
        "task": "Hospital reads",
        "ai": "Compares hospital worklists with billed claims and lists reads not yet billed.",
        "human": "Checks each report and bills it with the right component."
      },
      {
        "task": "Device monitoring",
        "ai": "Tracks every remote monitoring period and when it closes.",
        "human": "Bills each period with the report attached."
      }
    ]
  },
  "faqFirstGroup": "About cardiology billing",
  "faqMore": [
    {
      "name": "Two sites",
      "items": [
        {
          "title": "What if we own the equipment at an outside site?",
          "text": "Then the technical component may be yours to bill. We check your agreements and set it up correctly."
        },
        {
          "title": "How do you avoid billing the same test twice?",
          "text": "Each test is matched to one report and one site before billing."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
