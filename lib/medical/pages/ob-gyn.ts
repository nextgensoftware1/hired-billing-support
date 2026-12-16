/**
 * OB/GYN  (URL: /medical/ob-gyn)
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
  "slug": "ob-gyn",
  "name": "OB/GYN",
  "metaTitle": "OB/GYN Billing Services: Global Maternity & GYN | HBS",
  "metaDescription": "OB/GYN billing that handles global maternity packages, insurance changes mid-pregnancy, ultrasounds and well-woman visits with problem care.",
  "keyword": "OB/GYN billing services",
  "eyebrow": "For OB/GYN practices",
  "h1": "OB/GYN billing for a pregnancy that lasts longer than an insurance plan",
  "intro": "A pregnancy is billed as one global package, paid after delivery. But patients change insurance, transfer care, or deliver somewhere else. When that happens, the global has to be split, and most practices lose money in the gaps. We track every pregnancy from the first visit.",
  "includedTitle": "For the pregnancy and everything around it",
  "included": [
    "Global maternity billing",
    "Split billing when care or insurance changes",
    "Ultrasounds and other separately billed services",
    "Well-woman plus problem visits",
    "GYN procedures and surgery"
  ],
  "dayToDay": {
    "label": "Nine months of billing",
    "heading": "Where OB revenue goes missing",
    "rows": [
      {
        "when": "Month 1",
        "now": "The confirmation visit isn't billed, because 'it's part of the global'.",
        "withHbs": "Visits before the pregnancy is confirmed are billed separately when the payer allows it."
      },
      {
        "when": "Month 5",
        "now": "The patient changes insurance. Nobody notices until the delivery claim is denied.",
        "withHbs": "Coverage is rechecked during the pregnancy, and the global is split when it changes."
      },
      {
        "when": "Ultrasound",
        "now": "The anatomy scan is assumed to be included in the global.",
        "withHbs": "Ultrasounds are billed separately with the right code and diagnosis."
      },
      {
        "when": "Annual exam",
        "now": "A problem is treated at the well-woman visit, and only the preventive visit is billed.",
        "withHbs": "Both are billed, with modifier 25 when the note supports a separate problem visit."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One pregnancy",
    "heading": "How global maternity billing works, and where it splits",
    "sub": "Most payers pay one global fee after delivery. These are the moments that change what you bill.",
    "white": true,
    "data": {
      "kind": "timeline",
      "items": [
        {
          "when": "First visit",
          "what": "Confirmation",
          "text": "Visit to confirm the pregnancy.",
          "check": "Billable separately under this payer?"
        },
        {
          "when": "Weeks 8–40",
          "what": "Antepartum care",
          "text": "Routine visits included in the global.",
          "check": "Is coverage still the same plan?"
        },
        {
          "when": "Plan change",
          "what": "Split billing",
          "text": "Antepartum visits billed as 59425 (4–6) or 59426 (7+) instead of the global.",
          "check": "How many visits under each plan?"
        },
        {
          "when": "Delivery",
          "what": "Global code",
          "text": "59400 vaginal, or 59510 cesarean, including routine pre- and post-natal care.",
          "check": "Who delivered, and where?"
        },
        {
          "when": "Postpartum",
          "what": "Included",
          "text": "Routine postpartum visit included in the global.",
          "check": "Any separate problem visits?"
        }
      ],
      "note": "Codes and rules as commonly applied. Payer policies decide the details."
    }
  },
  "stats": {
    "heading": "OB/GYN billing, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of active pregnancies tracked until the global is billed"
      },
      {
        "value": "3",
        "label": "coverage checks per pregnancy, so plan changes are caught"
      },
      {
        "value": "+27%",
        "label": "average monthly collections across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "From first visit to postpartum",
    "heading": "Nine months, billed in full",
    "items": [
      {
        "title": "Pregnancy tracking",
        "text": "Every pregnancy logged from the first visit to the postpartum check."
      },
      {
        "title": "Global maternity",
        "text": "Delivery and global codes billed after delivery, with dates right."
      },
      {
        "title": "Split billing",
        "text": "Antepartum care billed separately when insurance or care changes."
      },
      {
        "title": "Ultrasounds and tests",
        "text": "Billed separately with the right diagnosis."
      },
      {
        "title": "Preventive and problem visits",
        "text": "Well-woman and problem care on the same day billed correctly."
      },
      {
        "title": "GYN procedures",
        "text": "Office and surgical procedures coded from the report."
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
    "heading": "OB/GYN billing questions",
    "items": [
      {
        "title": "What if the patient delivers at another practice?",
        "text": "We bill the antepartum care you provided, by the number of visits, instead of the global."
      },
      {
        "title": "Do you track Medicaid pregnancy coverage?",
        "text": "Yes. Pregnancy Medicaid has its own eligibility rules, and we check it during the pregnancy."
      },
      {
        "title": "Do you bill high-risk pregnancy care?",
        "text": "Yes, including extra visits and tests outside the global when the payer allows them."
      },
      {
        "title": "Do you handle midwives' billing?",
        "text": "Yes, under the rules each payer sets for certified nurse-midwives."
      }
    ]
  },
  "related": {
    "heading": "Also useful for women's health practices",
    "links": [
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Make sure every pregnancy is billed in full.",
    "text": "The free audit reviews your active pregnancies and recent deliveries, and shows where split billing or separate services were missed."
  },
  "reviewedBy": "the HBS OB/GYN billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Patient at 28 weeks",
    "caption": "Example patient. Insurance changed in month five.",
    "rows": [
      {
        "label": "Plan A visits",
        "value": "5: billed as 59425",
        "tone": "ok"
      },
      {
        "label": "Plan B from week 22",
        "value": "Verified",
        "tone": "ok"
      },
      {
        "label": "Anatomy ultrasound",
        "value": "Billed separately",
        "tone": "ok"
      },
      {
        "label": "Delivery",
        "value": "Global under Plan B",
        "tone": "plain"
      }
    ]
  },
  "ai": {
    "heading": "Nine months, watched carefully",
    "intro": "AI keeps track of every pregnancy and every coverage change. A person decides how the global is billed.",
    "rows": [
      {
        "task": "Pregnancy tracking",
        "ai": "Keeps a running count of visits and services for every active pregnancy.",
        "human": "Decides whether to bill the global or split it, and when."
      },
      {
        "task": "Coverage changes",
        "ai": "Rechecks coverage during the pregnancy and flags changes.",
        "human": "Verifies the new plan and updates the billing plan."
      }
    ]
  },
  "faqFirstGroup": "About OB/GYN billing",
  "faqMore": [
    {
      "name": "Gynecology",
      "items": [
        {
          "title": "Do you bill in-office procedures?",
          "text": "Yes, including IUD insertion, colposcopy and biopsies, with supplies where they're billable."
        },
        {
          "title": "Can you bill a problem visit at an annual exam?",
          "text": "Yes, when the note documents a separate, significant problem, with modifier 25."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
