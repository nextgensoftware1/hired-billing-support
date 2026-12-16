/**
 * Prior Authorization & Eligibility  (URL: /medical/prior-authorization)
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
  "slug": "prior-authorization",
  "name": "Prior Authorization & Eligibility",
  "metaTitle": "Prior Authorization & Eligibility Verification | HBS",
  "metaDescription": "Prior authorizations submitted and tracked to approval, and eligibility checked before every visit, so care isn't delayed and claims aren't denied.",
  "keyword": "prior authorization services",
  "eyebrow": "Prior authorization & eligibility",
  "h1": "Prior authorizations handled before they delay care",
  "intro": "A missing authorization means a delayed procedure, a frustrated patient, or a claim denied after the fact. We check eligibility before every visit, submit authorizations with the right records, and chase each one until there's an answer.",
  "includedTitle": "What we handle",
  "included": [
    "Eligibility checked before every visit",
    "Authorization requirements checked",
    "Requests sent with clinical records",
    "Status tracked to a decision",
    "Peer-to-peer scheduling and appeals"
  ],
  "dayToDay": {
    "label": "An ordinary week",
    "heading": "Where authorizations go wrong",
    "rows": [
      {
        "when": "Monday",
        "now": "An MRI is ordered. Nobody checks whether the plan requires authorization.",
        "withHbs": "Every order is checked against the payer's authorization rules the same day."
      },
      {
        "when": "Wednesday",
        "now": "The request is sent without the notes the payer asks for, and pends.",
        "withHbs": "Requests go out with the clinical records that support them."
      },
      {
        "when": "Next week",
        "now": "The patient calls to ask why their procedure hasn't been scheduled.",
        "withHbs": "We track every request daily and tell your team the moment it's approved."
      },
      {
        "when": "After the visit",
        "now": "The claim is denied: no authorization on file.",
        "withHbs": "Approved authorization numbers and dates are on the claim before it's sent."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One request, tracked",
    "heading": "From order to approval",
    "data": {
      "kind": "log",
      "items": [
        {
          "time": "Mon 9:10 am",
          "label": "Order",
          "text": "MRI lumbar spine ordered. Payer requires prior authorization."
        },
        {
          "time": "Mon 11:30 am",
          "label": "Submitted",
          "text": "Request sent through the payer portal with notes and conservative-treatment history."
        },
        {
          "time": "Wed 2:00 pm",
          "label": "Pended",
          "text": "Payer asked for the last physical therapy note. Sent the same hour."
        },
        {
          "time": "Thu 10:15 am",
          "label": "Approved",
          "text": "Authorization number and dates added to the chart and the order."
        },
        {
          "time": "Thu 10:20 am",
          "label": "Scheduled",
          "text": "Front desk told; patient called and booked."
        }
      ],
      "note": "Example request. Payer rules vary."
    }
  },
  "stats": {
    "heading": "Authorizations, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of scheduled patients' eligibility checked before the visit"
      },
      {
        "value": "24 hrs",
        "label": "or less between status checks on every open authorization"
      },
      {
        "value": "2+ hrs",
        "label": "returned to each provider per day across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Every request",
    "heading": "What we check and do",
    "items": [
      {
        "title": "Eligibility",
        "text": "Coverage, plan type, copays, deductibles and in-network status before every visit."
      },
      {
        "title": "Authorization rules",
        "text": "Whether the payer requires authorization for this service, at this site."
      },
      {
        "title": "Clinical records",
        "text": "Notes, imaging, test results and treatment history attached to the request."
      },
      {
        "title": "Submission",
        "text": "Through the payer's portal, fax or phone, as the payer requires."
      },
      {
        "title": "Tracking",
        "text": "Every open request checked daily until it's decided."
      },
      {
        "title": "Peer-to-peer",
        "text": "Scheduled for your provider when a payer asks for one."
      },
      {
        "title": "Denials and appeals",
        "text": "Appealed with the supporting records when the denial can be overturned."
      },
      {
        "title": "Claim link",
        "text": "Authorization numbers and dates on the claim before it's sent."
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
    "heading": "Prior authorization questions",
    "items": [
      {
        "title": "Which services do you handle authorizations for?",
        "text": "Imaging, procedures, surgeries, specialty medications, DME, therapy and referrals: whatever your payers require."
      },
      {
        "title": "Do you talk to the payer's clinical reviewers?",
        "text": "We handle the administrative side. When a payer asks for a peer-to-peer, we schedule it with your provider."
      },
      {
        "title": "What happens if an authorization is denied?",
        "text": "We find out why, send what was missing, and appeal when the records support it."
      },
      {
        "title": "How do we know what's approved?",
        "text": "Approvals are recorded in your EHR and you get a daily list of new decisions."
      }
    ]
  },
  "related": {
    "heading": "Before and after the visit",
    "links": [
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      },
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
      },
      {
        "name": "Virtual Medical Assistants",
        "href": "/medical/virtual-medical-assistants"
      }
    ]
  },
  "cta": {
    "heading": "Stop waiting on authorizations.",
    "text": "The free audit looks at your recent authorization denials and open requests, and shows where time is being lost."
  },
  "reviewedBy": "the HBS authorization team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Open authorizations this morning",
    "caption": "Example list, checked every day.",
    "rows": [
      {
        "label": "MRI lumbar spine",
        "value": "Approved: patient booked",
        "tone": "ok"
      },
      {
        "label": "Knee arthroscopy",
        "value": "Pended: notes sent",
        "tone": "plain"
      },
      {
        "label": "Specialty medication",
        "value": "Peer-to-peer Thu 3 pm",
        "tone": "bad"
      },
      {
        "label": "Echocardiogram",
        "value": "Not required",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Fewer forms, faster answers",
    "intro": "Authorizations are paperwork-heavy and time-sensitive. AI handles the reading and the reminders; people handle the payers.",
    "rows": [
      {
        "task": "Requirements",
        "ai": "Checks each new order against the payer's authorization rules and flags those that need one.",
        "human": "Confirms the requirement and prepares the request."
      },
      {
        "task": "Paperwork",
        "ai": "Pulls the relevant notes and results from the chart into the request.",
        "human": "Reviews the packet, submits it, and follows up until there's a decision."
      }
    ]
  },
  "faqFirstGroup": "About prior authorization",
  "faqMore": [
    {
      "name": "Eligibility",
      "items": [
        {
          "title": "How far ahead do you check eligibility?",
          "text": "Two to three business days before each visit, and same-day for add-ons."
        },
        {
          "title": "Do you check secondary insurance?",
          "text": "Yes, including coordination of benefits."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
