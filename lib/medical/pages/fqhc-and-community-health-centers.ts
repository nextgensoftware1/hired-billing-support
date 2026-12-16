/**
 * FQHCs & community health centers  (URL: /medical/fqhc)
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
  "slug": "fqhc",
  "name": "FQHCs & community health centers",
  "metaTitle": "FQHC Billing & Revenue Cycle Services | HBS",
  "metaDescription": "FQHC billing that follows PPS encounter rules, Medicaid wraparound, sliding fee documentation and UDS reporting, with a team that grows with your sites.",
  "keyword": "FQHC billing services",
  "eyebrow": "For FQHCs & community health centers",
  "h1": "FQHC billing has its own rules. Most billing companies don't know them.",
  "intro": "Health centers are paid by encounter, not by line item. Medicaid managed care plans may owe you a wraparound payment. Sliding fee discounts need proof. Generic billing gets these wrong, and every mistake is money that should have gone to patient care.",
  "includedTitle": "For every payer a health center sees",
  "included": [
    "PPS encounter billing",
    "Medicaid managed care and wraparound",
    "Sliding fee scale documentation",
    "Multi-payer eligibility",
    "UDS and grant reporting support"
  ],
  "quote": {
    "quote": "We're seeing 80 patients a day with a billing team sized for 50.",
    "by": "— A health center operations director",
    "text": "Community health centers grow faster than their back office. The result is unchecked eligibility, unworked denials and AR that ages while staff keep up with today."
  },
  "dayToDay": {
    "label": "A health center week",
    "heading": "Where FQHC revenue goes missing",
    "rows": [
      {
        "when": "Encounter billing",
        "now": "Claims are billed like a regular practice, and Medicare pays the wrong amount.",
        "withHbs": "Claims are billed as FQHC encounters, with the payment codes and line items Medicare expects."
      },
      {
        "when": "Managed care",
        "now": "Medicaid plans pay less than your PPS rate, and the difference is never claimed.",
        "withHbs": "Wraparound amounts are tracked and claimed under your state's process."
      },
      {
        "when": "Sliding fee",
        "now": "Patients are discounted without proof of income on file.",
        "withHbs": "Front desk steps make sure the documentation is there."
      },
      {
        "when": "Busy days",
        "now": "Eligibility isn't checked when the waiting room is full.",
        "withHbs": "Eligibility is checked for every scheduled patient before the day starts."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "How a health center is paid",
    "heading": "One visit, three ways of getting paid",
    "sub": "The same visit is paid differently depending on the payer. Each path needs its own billing.",
    "white": true,
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "Medicare",
          "code": "PPS encounter",
          "points": [
            "Billed as an FQHC encounter with the right G-code",
            "Qualifying visit rules applied"
          ]
        },
        {
          "title": "Medicaid",
          "code": "State PPS / APM",
          "points": [
            "Paid at your state's encounter rate",
            "State rules for what counts as a visit"
          ]
        },
        {
          "title": "Medicaid managed care",
          "code": "Plan payment + wraparound",
          "points": [
            "Plan pays its rate",
            "Difference claimed from the state"
          ]
        },
        {
          "title": "Commercial",
          "code": "Fee for service",
          "points": [
            "Billed by line item",
            "Contract rates checked"
          ]
        },
        {
          "title": "Uninsured",
          "code": "Sliding fee scale",
          "points": [
            "Discount by income and family size",
            "Documentation kept on file"
          ]
        },
        {
          "title": "Reporting",
          "code": "UDS",
          "points": [
            "Visit and patient data ready for UDS",
            "Payer mix and financial tables"
          ]
        }
      ],
      "note": "Payment rules vary by state. We follow your state's Medicaid and wraparound rules."
    }
  },
  "stats": {
    "heading": "Health centers, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of scheduled patients checked for eligibility before the day"
      },
      {
        "value": "98%",
        "label": "first-pass clean-claim rate across our medical clients"
      },
      {
        "value": "2×",
        "label": "checks on every claim: AI first, then a person"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Health center billing",
    "heading": "Encounters, wraparound and the reports after",
    "items": [
      {
        "title": "Encounter billing",
        "text": "Medicare and Medicaid encounters billed under PPS rules."
      },
      {
        "title": "Wraparound",
        "text": "Managed care shortfalls tracked and claimed."
      },
      {
        "title": "Eligibility",
        "text": "Medicaid, Medicare, managed care and commercial checked daily."
      },
      {
        "title": "Denials and AR",
        "text": "Worked by payer, with appeals tracked."
      },
      {
        "title": "Credentialing",
        "text": "Providers enrolled with Medicaid, Medicare and plans."
      },
      {
        "title": "Reporting",
        "text": "Data for UDS and grant reports pulled and checked."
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
    "heading": "FQHC billing questions",
    "items": [
      {
        "title": "Do you understand PPS billing?",
        "text": "Yes. Medicare and Medicaid encounters are billed under PPS rules, with your state's specifics."
      },
      {
        "title": "Can you help with wraparound payments?",
        "text": "Yes. We track managed care payments against your rate and claim the difference the way your state requires."
      },
      {
        "title": "Do you help with UDS?",
        "text": "We pull and check the billing and visit data UDS needs. Your team submits the report."
      },
      {
        "title": "Can you handle dental and behavioral health visits too?",
        "text": "Yes. Many health centers use us across medical, dental and behavioral health."
      }
    ]
  },
  "related": {
    "heading": "Health centers also ask about",
    "links": [
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "Credentialing & Payer Enrollment",
        "href": "/medical/credentialing"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Get paid the full rate for every encounter.",
    "text": "The free billing review checks recent encounters, wraparound claims and denials, and shows what's being missed."
  },
  "reviewedBy": "the HBS FQHC billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "This morning's schedule",
    "caption": "Example health center, checked before opening.",
    "rows": [
      {
        "label": "Patients scheduled",
        "value": "84",
        "tone": "plain"
      },
      {
        "label": "Eligibility checked",
        "value": "84 of 84",
        "tone": "ok"
      },
      {
        "label": "Coverage changed",
        "value": "3: patients told",
        "tone": "bad"
      },
      {
        "label": "Sliding fee files",
        "value": "All on record",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "High volume, checked carefully",
    "intro": "Health centers see many patients a day. AI handles volume; people handle the rules.",
    "rows": [
      {
        "task": "Eligibility",
        "ai": "Checks every scheduled patient across Medicaid, Medicare and plans overnight.",
        "human": "Calls patients whose coverage changed, before they arrive."
      },
      {
        "task": "Wraparound",
        "ai": "Compares managed care payments with your encounter rate.",
        "human": "Prepares and sends the wraparound claim under your state's rules."
      }
    ]
  },
  "faqFirstGroup": "About FQHC billing",
  "faqMore": [
    {
      "name": "Working together",
      "items": [
        {
          "title": "Do you work in our EHR?",
          "text": "Yes, including the EHRs most health centers use."
        },
        {
          "title": "Is there a long-term contract?",
          "text": "No. Start with a review, and stay because it works."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "b"
};
