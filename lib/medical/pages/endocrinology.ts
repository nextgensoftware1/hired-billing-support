/**
 * Endocrinology  (URL: /medical/endocrinology)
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
  "slug": "endocrinology",
  "name": "Endocrinology",
  "metaTitle": "Endocrinology Billing Services | HBS",
  "metaDescription": "Endocrinology billing for CGM, thyroid biopsies, diabetes education and the prior authorizations GLP-1s, insulin and pumps need.",
  "keyword": "endocrinology billing services",
  "eyebrow": "For endocrinology practices",
  "h1": "Endocrinology billing for the paperwork between visits",
  "intro": "Endocrinology has plenty of billable work outside the visit itself: CGM data reviews, diabetes education, thyroid biopsies. It also has a steady stream of prior authorizations for medications and devices. We make sure the work is billed and the authorizations don't hold up treatment.",
  "includedTitle": "The work between visits",
  "included": [
    "CGM placement and data interpretation",
    "Thyroid ultrasound and fine-needle aspiration",
    "Diabetes education billing",
    "Prior authorizations for GLP-1s, insulin and pumps",
    "Device and supply paperwork"
  ],
  "quote": {
    "quote": "Half my staff's week goes to prior authorizations.",
    "by": "— An endocrinology practice manager",
    "text": "Diabetes and obesity medications, pumps and sensors often need prior authorizations, step-therapy notes and renewals. Without someone tracking them, patients wait and staff spend their days on hold."
  },
  "dayToDay": {
    "label": "An endocrinology week",
    "heading": "Where the time and money go",
    "rows": [
      {
        "when": "CGM review",
        "now": "The provider reviews two weeks of sensor data. It's never billed.",
        "withHbs": "CGM interpretation is billed when the review is documented."
      },
      {
        "when": "New GLP-1 prescription",
        "now": "The authorization is denied: step therapy not documented.",
        "withHbs": "Requests include prior medications, A1c and the payer's criteria."
      },
      {
        "when": "Thyroid nodule",
        "now": "The biopsy is billed, the ultrasound guidance isn't.",
        "withHbs": "Biopsy codes include image guidance where the code allows."
      },
      {
        "when": "Authorization renewal",
        "now": "A patient's approval expires and the pharmacy stops the refill.",
        "withHbs": "Renewals are tracked and sent before the approval runs out."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "What we bill and track",
    "heading": "Endocrinology work that's often missed",
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "Continuous glucose monitoring",
          "code": "95249 / 95250 / 95251",
          "points": [
            "Sensor start and data recording",
            "Interpretation with a documented review"
          ]
        },
        {
          "title": "Thyroid biopsy",
          "code": "10005 and add-ons",
          "points": [
            "Fine-needle aspiration with ultrasound guidance",
            "Each additional lesion coded"
          ]
        },
        {
          "title": "Diabetes education",
          "code": "DSMT / MNT",
          "points": [
            "Accredited program rules",
            "Time and session count tracked"
          ]
        },
        {
          "title": "Medication prior auth",
          "code": "GLP-1s, insulin",
          "points": [
            "Step therapy and labs attached",
            "Renewal dates tracked"
          ]
        },
        {
          "title": "Pumps and sensors",
          "code": "DME",
          "points": [
            "Supplier paperwork and documentation",
            "Coverage criteria checked"
          ]
        },
        {
          "title": "Bone density",
          "code": "DXA",
          "points": [
            "Frequency limits checked",
            "Diagnosis supports the test"
          ]
        }
      ],
      "note": "Code ranges as commonly applied. Payer policies decide the details."
    }
  },
  "stats": {
    "heading": "Endocrinology, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of authorization renewal dates tracked ahead of time"
      },
      {
        "value": "2+ hrs",
        "label": "returned to each provider per day across our medical clients"
      },
      {
        "value": "2×",
        "label": "checks on every authorization: AI first, then a person"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Chronic care paperwork",
    "heading": "Medications, devices and the visits in between",
    "items": [
      {
        "title": "Visit and procedure coding",
        "text": "E/M, CGM, biopsies and in-office tests coded from the note."
      },
      {
        "title": "Medication authorizations",
        "text": "Requests with prior therapies, labs and criteria; renewals tracked."
      },
      {
        "title": "Device paperwork",
        "text": "Pump and sensor documentation for suppliers and payers."
      },
      {
        "title": "Diabetes education",
        "text": "Sessions billed under the program's rules."
      },
      {
        "title": "Lab and imaging orders",
        "text": "Authorizations checked before scheduling."
      },
      {
        "title": "Denials and appeals",
        "text": "Medication and device denials appealed with the clinical record."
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
    "heading": "Endocrinology billing questions",
    "items": [
      {
        "title": "Can you handle GLP-1 prior authorizations?",
        "text": "Yes, with the payer's criteria, prior therapies and labs attached, and renewals tracked."
      },
      {
        "title": "Do you bill CGM interpretation?",
        "text": "Yes, when the review is documented and the payer's frequency rules allow it."
      },
      {
        "title": "Do you work with pharmacies and DME suppliers?",
        "text": "We send the documentation they need and follow up until the order is filled."
      },
      {
        "title": "Do you handle obesity medicine billing?",
        "text": "Yes, including coverage checks, since many plans treat weight-loss medications differently."
      }
    ]
  },
  "related": {
    "heading": "Where endocrinology practices lose the most time",
    "links": [
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "Virtual Medical Assistants",
        "href": "/medical/virtual-medical-assistants"
      },
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      }
    ]
  },
  "cta": {
    "heading": "Stop losing days to authorizations.",
    "text": "The free audit reviews your open and denied authorizations, and the CGM and procedure work that wasn't billed."
  },
  "reviewedBy": "the HBS endocrinology billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "This week's authorizations",
    "caption": "Example list, tracked daily.",
    "rows": [
      {
        "label": "GLP-1, new start",
        "value": "Approved: step therapy sent",
        "tone": "ok"
      },
      {
        "label": "Insulin pump",
        "value": "Supplier paperwork sent",
        "tone": "plain"
      },
      {
        "label": "CGM sensors",
        "value": "Renewal due in 14 days",
        "tone": "bad"
      },
      {
        "label": "Thyroid FNA",
        "value": "Not required",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Authorizations that don't wait on memory",
    "intro": "AI tracks every request and renewal date. A person builds the request and talks to the payer.",
    "rows": [
      {
        "task": "Prior authorizations",
        "ai": "Pulls prior medications, labs and notes for each request, and tracks renewal dates.",
        "human": "Builds the request to the payer's criteria, submits it and follows up."
      },
      {
        "task": "Billable work",
        "ai": "Finds CGM reviews and procedures documented but not billed.",
        "human": "A coder checks each one and bills it."
      }
    ]
  },
  "faqFirstGroup": "About endocrinology billing",
  "faqMore": [
    {
      "name": "Devices and supplies",
      "items": [
        {
          "title": "Do you bill insulin pump training?",
          "text": "Yes, where the payer covers it and the training is documented."
        },
        {
          "title": "Who orders supplies from the DME company?",
          "text": "Your team prescribes; we handle the paperwork and follow-up."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "a"
};
