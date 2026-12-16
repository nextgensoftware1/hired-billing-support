/**
 * Labs & imaging centers  (URL: /medical/labs-and-imaging)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx (used by Dental and Medical).
 * Text in [square brackets] needs a real fact before launch.
 */
import type { DentalPage } from "../types";
import type { Extras } from "../../dental/extras";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
  "kind": "practice",
  "section": "medical",
  "slug": "labs-and-imaging",
  "name": "Labs & imaging centers",
  "metaTitle": "Order Intake & Billing for Labs and Imaging Centers | HBS",
  "metaDescription": "Labs and imaging centers lose money at order intake. We check every order for diagnosis, coverage and authorization before the test, then bill it cleanly.",
  "keyword": "lab and imaging billing services",
  "eyebrow": "For labs & imaging centers",
  "h1": "Most lab and imaging denials start with the order, not the claim",
  "intro": "An order arrives without a diagnosis code. The insurance on file is old. The authorization was never requested. The test is done anyway, and the denial shows up weeks later. We check every order when it arrives, so problems are fixed before the test.",
  "includedTitle": "What we check and handle",
  "included": [
    "Order completeness review",
    "Follow-up with referring offices",
    "Eligibility and authorization before the test",
    "Clean billing handoff",
    "Denials traced back to intake"
  ],
  "dayToDay": {
    "label": "One order",
    "heading": "How an incomplete order becomes a denial",
    "rows": [
      {
        "when": "Order arrives",
        "now": "It's missing a diagnosis code that supports the test.",
        "withHbs": "Orders are checked on arrival, and the referring office is asked for what's missing."
      },
      {
        "when": "Scheduling",
        "now": "The patient is booked before coverage is checked.",
        "withHbs": "Eligibility is verified before the appointment is confirmed."
      },
      {
        "when": "Authorization",
        "now": "The MRI is done; the authorization never came.",
        "withHbs": "Authorizations are approved before the test, or the patient is rescheduled."
      },
      {
        "when": "Billing",
        "now": "The claim is denied and nobody knows why it happened.",
        "withHbs": "Each denial is traced to its cause at intake, so it stops happening."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "Order pipeline",
    "heading": "Every order, checked at each stage",
    "sub": "Orders move through these stages. Most problems can be caught at the first two.",
    "white": true,
    "data": {
      "kind": "flow",
      "items": [
        {
          "when": "Intake",
          "stage": "Complete?",
          "text": "Diagnosis, insurance, signature and records."
        },
        {
          "when": "Follow-up",
          "stage": "Missing info",
          "text": "Referring office contacted for what's missing."
        },
        {
          "when": "Coverage",
          "stage": "Eligible?",
          "text": "Plan active and test covered."
        },
        {
          "when": "Authorization",
          "stage": "Approved?",
          "text": "Requested and approved before scheduling."
        },
        {
          "when": "Test",
          "stage": "Done",
          "text": "Performed and resulted."
        },
        {
          "when": "Billing",
          "stage": "Clean claim",
          "text": "Sent with everything attached."
        }
      ]
    }
  },
  "stats": {
    "heading": "Labs and imaging, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of orders checked for completeness on arrival"
      },
      {
        "value": "0",
        "label": "tests scheduled without an authorization check"
      },
      {
        "value": "98%",
        "label": "first-pass clean-claim rate across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "For labs & imaging centers",
    "heading": "What we take off your team",
    "items": [
      {
        "title": "Order review",
        "text": "Every order checked for diagnosis, insurance and signatures."
      },
      {
        "title": "Referring office follow-up",
        "text": "Missing information requested and tracked."
      },
      {
        "title": "Eligibility",
        "text": "Coverage checked before scheduling."
      },
      {
        "title": "Authorizations",
        "text": "Requested, tracked and attached."
      },
      {
        "title": "Billing",
        "text": "Claims sent with complete records."
      },
      {
        "title": "Reporting",
        "text": "Orders by stage, and denials by intake cause."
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
    "heading": "Lab and imaging questions",
    "items": [
      {
        "title": "Do you contact referring providers directly?",
        "text": "Yes. We call and message referring offices for missing information, and track every request."
      },
      {
        "title": "Do you handle imaging authorizations through benefit managers?",
        "text": "Yes, including the radiology benefit managers many plans use."
      },
      {
        "title": "Can you bill for our lab too?",
        "text": "Yes. We bill lab and imaging claims after intake checks."
      },
      {
        "title": "What reports do we get?",
        "text": "Orders by stage, open requests, and denials traced to their cause."
      }
    ]
  },
  "related": {
    "heading": "Services labs and imaging centers use most",
    "links": [
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Fix the order before the test.",
    "text": "The free workflow review traces a sample of recent denials back to intake and shows where they started."
  },
  "reviewedBy": "the HBS diagnostics team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Orders received today",
    "caption": "Example imaging center.",
    "rows": [
      {
        "label": "Orders in",
        "value": "62",
        "tone": "plain"
      },
      {
        "label": "Complete on arrival",
        "value": "51",
        "tone": "ok"
      },
      {
        "label": "Missing diagnosis",
        "value": "7: offices contacted",
        "tone": "bad"
      },
      {
        "label": "Authorizations needed",
        "value": "9: 6 approved",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Every order read on arrival",
    "intro": "AI reads orders as they come in. People chase what's missing.",
    "rows": [
      {
        "task": "Order intake",
        "ai": "Reads each order and flags missing diagnosis, insurance or signatures.",
        "human": "Contacts the referring office and tracks the request."
      },
      {
        "task": "Denials",
        "ai": "Traces each denial back to the order it came from.",
        "human": "Fixes the intake step so the same denial doesn't repeat."
      }
    ]
  },
  "faqFirstGroup": "About labs and imaging",
  "faqMore": [
    {
      "name": "Set-up",
      "items": [
        {
          "title": "Do you work in our RIS or LIS?",
          "text": "Yes. We work in your systems and your billing platform."
        },
        {
          "title": "Can you cover evening and weekend orders?",
          "text": "[Confirm your coverage hours.]"
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
