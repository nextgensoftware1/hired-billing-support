/**
 * Medical Coding & Audits  (URL: /medical/coding-audits)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx (used by Dental and Medical).
 * Text in [square brackets] needs a real fact before launch.
 */
import type { DentalPage } from "../../types";
import type { Extras } from "../../extras";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
  "kind": "service",
  "section": "medical",
  "slug": "coding-audits",
  "name": "Medical Coding & Audits",
  "metaTitle": "Medical Coding & Coding Audit Services | HBS",
  "metaDescription": "Certified medical coding and chart audits: E/M levels, modifiers and ICD-10 specificity checked against the note, so claims are paid and defensible.",
  "keyword": "medical coding services",
  "eyebrow": "Medical coding & audits",
  "h1": "Medical coding that matches the note, every time",
  "intro": "Undercoding costs you money on every visit. Overcoding costs you in an audit. We code from the documentation, audit what's already been billed, and show your providers exactly where the notes and the codes don't line up.",
  "includedTitle": "What we code and check",
  "included": [
    "E/M levels by MDM or time",
    "Procedures and modifiers",
    "ICD-10 to the right specificity",
    "Pre-bill and retrospective audits",
    "Provider feedback"
  ],
  "dayToDay": {
    "label": "Where coding goes wrong",
    "heading": "Small coding gaps, repeated every day",
    "rows": [
      {
        "when": "Busy clinic day",
        "now": "Every visit is billed as a 99213 because it feels safe.",
        "withHbs": "Each E/M level is set from the medical decision-making or total time in the note."
      },
      {
        "when": "Procedure + visit",
        "now": "A visit on the same day as a procedure is denied: no modifier 25.",
        "withHbs": "Modifiers are added only when the note supports a separate, significant service."
      },
      {
        "when": "Diagnosis codes",
        "now": "Unspecified codes are used because they're quicker to find.",
        "withHbs": "Diagnoses are coded to the specificity the note supports, laterality included."
      },
      {
        "when": "Payer audit letter",
        "now": "Nobody knows how the codes were chosen, or whether the notes back them up.",
        "withHbs": "Regular audits mean you already know where you stand, and have the paperwork."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "What we check",
    "heading": "The coding issues that cost practices most",
    "sub": "We look for these in every chart we code or audit.",
    "white": true,
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "E/M levels",
          "code": "99202–99215",
          "points": [
            "Level set by MDM or total time",
            "Time documented when used",
            "No default levels"
          ]
        },
        {
          "title": "Modifier 25",
          "code": "Same-day E/M",
          "points": [
            "Separate, significant service in the note",
            "Not used on every procedure visit"
          ]
        },
        {
          "title": "Modifier 59 / X{EPSU}",
          "code": "Distinct services",
          "points": [
            "Used only to bypass a valid NCCI edit",
            "The more specific X modifier preferred"
          ]
        },
        {
          "title": "ICD-10 specificity",
          "code": "Diagnoses",
          "points": [
            "Laterality and episode of care",
            "Unspecified codes only when the note is unspecified"
          ]
        },
        {
          "title": "Telehealth",
          "code": "Place of service",
          "points": [
            "POS 02 or 10 as the payer requires",
            "Modifier 95 where the payer asks for it"
          ]
        },
        {
          "title": "NCCI edits",
          "code": "Code pairs",
          "points": [
            "Bundled services not billed separately",
            "Medically unlikely edit limits respected"
          ]
        }
      ],
      "note": "Rules vary by payer. We follow each payer's own policy."
    }
  },
  "stats": {
    "heading": "Coding, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of codes set from the signed note, never from habit"
      },
      {
        "value": "2×",
        "label": "checks on every chart: AI first, then a certified coder"
      },
      {
        "value": "98%",
        "label": "first-pass clean-claim rate across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Our coding work",
    "heading": "Coding and audits, done properly",
    "items": [
      {
        "title": "Pro-fee coding",
        "text": "E/M, procedures, injections and in-office tests coded from the note."
      },
      {
        "title": "Modifier review",
        "text": "25, 59, the X modifiers, 26/TC and others used only when supported."
      },
      {
        "title": "Diagnosis coding",
        "text": "ICD-10-CM to the right specificity, with HCC capture where it applies."
      },
      {
        "title": "Pre-bill review",
        "text": "High-risk claims checked before they go out."
      },
      {
        "title": "Retrospective audits",
        "text": "A sample of billed visits per provider reviewed against the notes."
      },
      {
        "title": "Provider feedback",
        "text": "Short, specific notes on what to document so the code is supported."
      },
      {
        "title": "Payer policy checks",
        "text": "Local and payer-specific rules checked for the services you bill most."
      },
      {
        "title": "Audit support",
        "text": "Records and coding rationale ready if a payer asks."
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
    "heading": "Coding questions",
    "items": [
      {
        "title": "Are your coders certified?",
        "text": "Coder credentials and qualifications are confirmed before work begins."
      },
      {
        "title": "Will you change the codes our providers choose?",
        "text": "Only when the note supports a different code. We explain every change, and the provider has the final say on documentation."
      },
      {
        "title": "How often should we audit?",
        "text": "Most practices benefit from a quarterly sample per provider, and a focused review whenever a payer changes a policy."
      },
      {
        "title": "Do you code for specialties?",
        "text": "Yes, including behavioral health, cardiology, orthopedics, OB/GYN, endocrinology and neurology."
      }
    ]
  },
  "related": {
    "heading": "Coding pays off further down the line",
    "links": [
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      },
      {
        "name": "MIPS Reporting",
        "href": "/medical/mips"
      }
    ]
  },
  "cta": {
    "heading": "Find out what your coding is costing you.",
    "text": "The free audit reviews a sample of recent visits per provider and shows where codes and notes don't match."
  },
  "reviewedBy": "the HBS coding team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Chart audit: follow-up visit",
    "caption": "Example chart, reviewed against the note.",
    "rows": [
      {
        "label": "Billed",
        "value": "99213",
        "tone": "plain"
      },
      {
        "label": "Note supports",
        "value": "99214: moderate MDM",
        "tone": "ok"
      },
      {
        "label": "Modifier 25",
        "value": "Supported",
        "tone": "ok"
      },
      {
        "label": "Diagnosis",
        "value": "Unspecified: more specific code available",
        "tone": "bad"
      },
      {
        "label": "Provider note",
        "value": "Sent with the fix",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "AI reads the note. A certified coder decides.",
    "intro": "AI is quick at reading notes and spotting patterns across thousands of claims. Choosing the code stays with a person who can defend it.",
    "rows": [
      {
        "task": "Coding",
        "ai": "Reads the signed note and suggests codes, modifiers and diagnoses with the supporting text highlighted.",
        "human": "A certified coder reviews each suggestion, decides, and queries the provider when the note is unclear."
      },
      {
        "task": "Audits",
        "ai": "Scans billed claims for patterns, such as one E/M level on every visit or modifier 25 on every procedure.",
        "human": "The coder audits those charts and writes specific feedback for each provider."
      }
    ]
  },
  "faqFirstGroup": "About coding and audits",
  "faqMore": [
    {
      "name": "Audits",
      "items": [
        {
          "title": "What does an audit report include?",
          "text": "The visits reviewed, codes billed vs. supported, the dollar impact, and specific documentation tips for each provider."
        },
        {
          "title": "Can an audit find money we're owed?",
          "text": "Yes. Undercoding is common, and correctly coded visits can often be corrected and rebilled within the payer's limits."
        },
        {
          "title": "Is an audit confidential?",
          "text": "Yes. It's covered by your BAA, and results go only to the people you choose."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
