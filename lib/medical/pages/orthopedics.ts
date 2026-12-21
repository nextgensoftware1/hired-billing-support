/**
 * Orthopedics  (URL: /medical/orthopedics)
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
  "slug": "orthopedics",
  "name": "Orthopedics",
  "metaTitle": "Orthopedic Billing & Coding Services | HBS",
  "metaDescription": "Orthopedic billing that tracks global periods, surgical modifiers, injections, DME and workers' comp claims, so surgeries and follow-ups are paid correctly.",
  "keyword": "orthopedic billing services",
  "eyebrow": "For orthopedic practices",
  "h1": "Orthopedic billing that knows where every global period ends",
  "intro": "Orthopedics lives on surgical global periods, modifiers and injections, plus workers' comp and auto claims that follow their own rules. Miss a modifier inside a global period and the visit isn't paid. We track every surgery from the decision to the last follow-up.",
  "includedTitle": "From the OR to the last follow-up",
  "included": [
    "Surgical global period tracking",
    "Modifiers 24, 25, 57, 58, 78, 79",
    "Injections with drug codes",
    "DME and bracing",
    "Workers' comp and auto claims"
  ],
  "dayToDay": {
    "label": "An orthopedic week",
    "heading": "Where ortho revenue slips",
    "rows": [
      {
        "when": "Decision for surgery",
        "now": "The visit where surgery is decided is billed without modifier 57, and denied as part of the global.",
        "withHbs": "Modifier 57 is added when the note shows the decision for surgery."
      },
      {
        "when": "Post-op month 2",
        "now": "The patient comes in for an unrelated injury. The visit is bundled into the global.",
        "withHbs": "Unrelated visits in a global period are billed with modifier 24 and a different diagnosis."
      },
      {
        "when": "Injection day",
        "now": "The joint injection is billed, the drug isn't.",
        "withHbs": "Procedure and drug codes are billed together, with units matched to the note."
      },
      {
        "when": "Work injury",
        "now": "A workers' comp visit goes to the patient's health plan and is denied.",
        "withHbs": "Claim numbers and adjusters are captured at intake, and the claim goes to the right carrier."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One surgery, start to finish",
    "heading": "How a 90-day global period gets billed",
    "sub": "Major surgeries usually carry a 90-day global period. These are the points where modifiers decide whether a visit is paid.",
    "white": true,
    "data": {
      "kind": "timeline",
      "items": [
        {
          "when": "Day −1",
          "what": "Decision",
          "text": "Visit where surgery is decided.",
          "check": "Modifier 57 on the E/M?"
        },
        {
          "when": "Day 0",
          "what": "Surgery",
          "text": "Procedure billed with laterality (RT/LT).",
          "check": "Are all related procedures on one claim?"
        },
        {
          "when": "Days 1–90",
          "what": "Global",
          "text": "Routine post-op visits included, not billed separately.",
          "check": "Is this visit related to the surgery?"
        },
        {
          "when": "Unrelated visit",
          "what": "Modifier 24",
          "text": "New problem during the global, billed separately.",
          "check": "Different diagnosis documented?"
        },
        {
          "when": "Back to the OR",
          "what": "Modifier 78 / 58 / 79",
          "text": "Related return, staged procedure or unrelated surgery.",
          "check": "Which modifier does the note support?"
        }
      ],
      "note": "Global days and modifier rules as commonly applied. Payer policies decide the details."
    }
  },
  "stats": {
    "heading": "Orthopedic billing, by the numbers",
    "items": [
      {
        "value": "90",
        "label": "days of global period tracked after every major surgery"
      },
      {
        "value": "100%",
        "label": "of surgical claims checked for modifiers and laterality"
      },
      {
        "value": "+27%",
        "label": "average monthly collections across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Surgery season, every season",
    "heading": "Every procedure, every follow-up, every carrier",
    "items": [
      {
        "title": "Surgical coding",
        "text": "Procedures coded from the op note, with laterality and related codes together."
      },
      {
        "title": "Global period tracking",
        "text": "Every surgery's global window tracked so visits are billed or bundled correctly."
      },
      {
        "title": "Modifiers",
        "text": "24, 25, 57, 58, 78 and 79 applied only when the note supports them."
      },
      {
        "title": "Injections",
        "text": "Joint injections billed with the drug code and the right units."
      },
      {
        "title": "DME",
        "text": "Braces and supports billed with HCPCS codes and supplier rules."
      },
      {
        "title": "Workers' comp and auto",
        "text": "Carrier, claim number and adjuster captured, and claims followed up."
      }
    ]
  },
  "proof": [
    {
      "kind": "quote",
      "quote": "Their remote team is always available, accurate, and proactive.",
      "name": "Dr. Layla Hassan, MD",
      "role": "Genesis Internal Medicine"
    }
  ],
  "faq": {
    "heading": "Orthopedic billing questions",
    "items": [
      {
        "title": "Do you bill workers' comp and auto claims?",
        "text": "Yes. We capture the carrier and claim details at intake and follow each claim to payment."
      },
      {
        "title": "Do you handle surgeries done at a hospital or surgery center?",
        "text": "We bill your professional fees. ASC facility billing needs are confirmed during the free audit."
      },
      {
        "title": "Can you help with prior authorizations for surgery and MRIs?",
        "text": "Yes. Authorizations are checked when the order is placed and tracked to approval."
      },
      {
        "title": "Do you bill physical therapy too?",
        "text": "Yes, with timed codes and units checked against the minutes in the note."
      }
    ]
  },
  "related": {
    "heading": "Pairs well with ortho billing",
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
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Stop losing visits inside the global period.",
    "text": "The free audit reviews recent surgeries and follow-ups, and shows where modifiers and bundling are costing you."
  },
  "reviewedBy": "the HBS orthopedic billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Knee arthroscopy, post-op day 30",
    "caption": "Example patient, global period tracked.",
    "rows": [
      {
        "label": "Global period",
        "value": "Day 30 of 90",
        "tone": "plain"
      },
      {
        "label": "Post-op check today",
        "value": "Included, not billed",
        "tone": "ok"
      },
      {
        "label": "New wrist injury",
        "value": "E/M + modifier 24",
        "tone": "ok"
      },
      {
        "label": "Wrist brace",
        "value": "DME billed with HCPCS",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Every global period watched",
    "intro": "AI keeps track of every surgery's global window. A coder decides what each visit inside it means.",
    "rows": [
      {
        "task": "Global periods",
        "ai": "Flags every visit that falls inside a surgical global period.",
        "human": "A coder reviews the note and decides: bundled, or billed with 24, 25 or 79."
      },
      {
        "task": "Injections",
        "ai": "Matches each injection to its drug, dose and units in the note.",
        "human": "Checks the claim before it's sent."
      }
    ]
  },
  "faqFirstGroup": "About orthopedic billing",
  "faqMore": [
    {
      "name": "Surgery",
      "items": [
        {
          "title": "How do you know which visits are in a global period?",
          "text": "We track the surgery date and global days for every procedure, and check each visit against them."
        },
        {
          "title": "Do you bill assistant surgeons?",
          "text": "Yes, with the assistant-at-surgery modifiers the payer requires."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "b"
};
