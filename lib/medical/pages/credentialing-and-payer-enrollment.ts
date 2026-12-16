/**
 * Credentialing & Payer Enrollment  (URL: /medical/credentialing)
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
  "slug": "credentialing",
  "name": "Credentialing & Payer Enrollment",
  "metaTitle": "Provider Credentialing & Payer Enrollment | HBS",
  "metaDescription": "Provider credentialing and payer enrollment handled end to end: CAQH, applications, follow-up and revalidation, so new providers can bill from day one.",
  "keyword": "provider credentialing services",
  "eyebrow": "Credentialing & payer enrollment",
  "h1": "Credentialing that's done before your new provider starts",
  "intro": "A new provider who isn't enrolled can't be billed, or is billed out of network. Credentialing often takes months, and most of that time is waiting for someone to follow up. We start early and chase every application to an effective date.",
  "includedTitle": "From application to first payment",
  "included": [
    "CAQH profile set-up and upkeep",
    "Medicare, Medicaid and commercial applications",
    "Payer follow-up to approval",
    "Contract and effective dates",
    "Revalidation and re-credentialing"
  ],
  "quote": {
    "quote": "She starts Monday. Is she in-network yet?",
    "by": "— A question nobody wants to answer with 'not yet'",
    "text": "Most credentialing delays aren't caused by payers. They're caused by an application that sat incomplete for six weeks because nobody checked."
  },
  "dayToDay": {
    "label": "A new provider joins",
    "heading": "Where credentialing gets stuck",
    "rows": [
      {
        "when": "Offer signed",
        "now": "Credentialing starts after the provider's first day.",
        "withHbs": "We start the day the offer is signed, while the paperwork is fresh."
      },
      {
        "when": "Week 3",
        "now": "An application is missing one document, and nobody knows.",
        "withHbs": "We check each application's status every week and send what's missing that day."
      },
      {
        "when": "Week 8",
        "now": "The payer says it never received the application.",
        "withHbs": "We keep proof of every submission and every call, with reference numbers."
      },
      {
        "when": "Year 3",
        "now": "Revalidation is missed, and claims start denying.",
        "withHbs": "Every revalidation and re-credentialing date is tracked months ahead."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "The credentialing timeline",
    "heading": "From offer letter to first paid claim",
    "sub": "Payers often take 60 to 120 days or more. Starting early is the only way to shorten the wait.",
    "white": true,
    "data": {
      "kind": "timeline",
      "items": [
        {
          "when": "Week 1",
          "what": "Documents",
          "text": "License, DEA, board certification, malpractice, CV and NPI collected.",
          "check": "Is anything expired or missing?"
        },
        {
          "when": "Week 1–2",
          "what": "CAQH",
          "text": "Profile completed, attested and released to payers.",
          "check": "Is the CAQH profile current and attested?"
        },
        {
          "when": "Week 2",
          "what": "Applications",
          "text": "Medicare (PECOS), Medicaid and commercial applications sent.",
          "check": "Has every payer received a complete application?"
        },
        {
          "when": "Weeks 3–16",
          "what": "Follow-up",
          "text": "Status checked every week until approval.",
          "check": "What does the payer need from us now?"
        },
        {
          "when": "Approval",
          "what": "Effective date",
          "text": "Contract and effective date confirmed and loaded into billing.",
          "check": "Can claims go out under this provider?"
        }
      ]
    }
  },
  "stats": {
    "heading": "Credentialing, by the numbers",
    "items": [
      {
        "value": "7 days",
        "label": "or less between status checks on every open application"
      },
      {
        "value": "100%",
        "label": "of revalidation dates tracked ahead of time"
      },
      {
        "value": "1",
        "label": "tracker showing every provider and payer"
      }
    ],
    "note": "Our standard for every HBS medical client."
  },
  "checklist": {
    "label": "End to end",
    "heading": "What credentialing with HBS covers",
    "items": [
      {
        "title": "CAQH ProView",
        "text": "Profiles set up, kept current and re-attested on time."
      },
      {
        "title": "Medicare enrollment",
        "text": "PECOS applications, reassignments and revalidations."
      },
      {
        "title": "Medicaid enrollment",
        "text": "State Medicaid and managed Medicaid plans."
      },
      {
        "title": "Commercial payers",
        "text": "Applications and contracts for the plans your patients use."
      },
      {
        "title": "Group and facility enrollment",
        "text": "New locations and group NPIs added correctly."
      },
      {
        "title": "Follow-up",
        "text": "Weekly status checks, with every call and reference number logged."
      },
      {
        "title": "Effective dates",
        "text": "Confirmed and loaded into billing, so claims aren't sent too early."
      },
      {
        "title": "Re-credentialing",
        "text": "Revalidation and license expiry dates tracked months ahead."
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
    "heading": "Credentialing questions",
    "items": [
      {
        "title": "How long does credentialing take?",
        "text": "It depends on the payer. Many take 60 to 120 days or more, which is why we start as soon as the offer is signed."
      },
      {
        "title": "Can a provider see patients before they're credentialed?",
        "text": "They can see patients, but billing rules vary by payer. We'll tell you which payers allow retroactive effective dates and which don't."
      },
      {
        "title": "What do you need from the provider?",
        "text": "License, DEA, board certification, malpractice insurance, CV, NPI and work history. We send one checklist."
      },
      {
        "title": "Do you handle revalidation for existing providers?",
        "text": "Yes. We track every date and start each renewal well before it's due."
      }
    ]
  },
  "related": {
    "heading": "Once you're enrolled",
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
    "heading": "Hiring a provider? Start credentialing now.",
    "text": "Tell us who's joining and which payers you bill. We'll send the checklist and a timeline, and start the same week."
  },
  "reviewedBy": "the HBS credentialing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Dr. Patel, joining March 1",
    "caption": "Example tracker.",
    "rows": [
      {
        "label": "CAQH profile",
        "value": "Attested",
        "tone": "ok"
      },
      {
        "label": "Medicare (PECOS)",
        "value": "Approved",
        "tone": "ok"
      },
      {
        "label": "State Medicaid",
        "value": "In review, week 6",
        "tone": "plain"
      },
      {
        "label": "Commercial plan A",
        "value": "Missing malpractice page: sent today",
        "tone": "bad"
      },
      {
        "label": "Commercial plan B",
        "value": "Effective March 1",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Nothing waits for someone to remember",
    "intro": "Credentialing is mostly dates and follow-up. AI keeps track; a person makes the calls and fixes what's missing.",
    "rows": [
      {
        "task": "Tracking",
        "ai": "Watches every application, expiry and revalidation date, and builds the week's follow-up list.",
        "human": "Calls the payers, sends what's missing, and logs every reference number."
      },
      {
        "task": "Applications",
        "ai": "Pre-fills applications from the provider's documents and CAQH profile.",
        "human": "Checks every field before it's signed and submitted."
      }
    ]
  },
  "faqFirstGroup": "About credentialing",
  "faqMore": [
    {
      "name": "Working with you",
      "items": [
        {
          "title": "Will we see the status of each application?",
          "text": "Yes. You get a tracker showing every provider, payer, status and next step."
        },
        {
          "title": "Do you negotiate payer contracts?",
          "text": "We can prepare the data for rate discussions. The payer decides the rates."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "b"
};
