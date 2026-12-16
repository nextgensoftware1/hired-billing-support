/**
 * Health plans & payers  (URL: /medical/payers)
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
  "slug": "payers",
  "name": "Health plans & payers",
  "metaTitle": "Back-Office Support for Health Plans & Payers | HBS",
  "metaDescription": "Extra capacity for health plan operations: authorization queues, claims support, provider inquiries and data upkeep, without adding permanent headcount.",
  "keyword": "payer operations outsourcing",
  "eyebrow": "For health plans & payers",
  "h1": "When the queue grows faster than the team, add capacity, not headcount",
  "intro": "Open enrollment, a new contract, a policy change: payer queues grow in waves. Hiring for the peak leaves you overstaffed after. We add trained people to your authorization, claims and provider service queues, and scale back when the wave passes.",
  "includedTitle": "Queues we can work",
  "included": [
    "Authorization intake and queue support",
    "Claims processing support",
    "Provider inquiries",
    "Enrollment and document indexing",
    "Provider data upkeep"
  ],
  "dayToDay": {
    "label": "A payer operations week",
    "heading": "Where payer queues back up",
    "rows": [
      {
        "when": "Open enrollment",
        "now": "Enrollment documents pile up faster than the team can index them.",
        "withHbs": "Extra people added for the peak, then scaled back."
      },
      {
        "when": "Authorization queue",
        "now": "Requests wait days for intake, and providers call to chase them.",
        "withHbs": "Intake and completeness checks done the same day, ready for your clinical reviewers."
      },
      {
        "when": "Provider calls",
        "now": "Status questions tie up staff who should be processing.",
        "withHbs": "Provider inquiries answered from your systems and scripts."
      },
      {
        "when": "Provider data",
        "now": "Directory and address updates sit in a backlog.",
        "withHbs": "Provider data changes worked daily and checked."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "Queue health",
    "heading": "What we watch every day",
    "sub": "Each queue has a target. We report against it daily.",
    "data": {
      "kind": "log",
      "items": [
        {
          "time": "7:00",
          "label": "Queue check",
          "text": "Overnight volume counted for every queue we work."
        },
        {
          "time": "8:00",
          "label": "Authorization intake",
          "text": "New requests checked for completeness and routed."
        },
        {
          "time": "10:00",
          "label": "Provider inquiries",
          "text": "Calls and messages answered from your systems."
        },
        {
          "time": "13:00",
          "label": "Backlog",
          "text": "Oldest items worked first."
        },
        {
          "time": "16:00",
          "label": "Quality",
          "text": "Sample of the day's work checked."
        },
        {
          "time": "17:30",
          "label": "Daily report",
          "text": "Volume, turnaround and backlog against target."
        }
      ],
      "note": "Example day. Schedules follow your SLAs."
    }
  },
  "stats": {
    "heading": "Payer operations, by the numbers",
    "items": [
      {
        "value": "24 hrs",
        "label": "between queue and turnaround reports, at most"
      },
      {
        "value": "100%",
        "label": "of work done in your systems, to your procedures"
      },
      {
        "value": "2×",
        "label": "checks: AI flags, a person decides"
      }
    ],
    "note": "Our standard for every HBS medical client."
  },
  "checklist": {
    "label": "Payer operations",
    "heading": "Queues we can take off your team",
    "items": [
      {
        "title": "Authorization intake",
        "text": "Requests checked and routed. Clinical decisions stay with your reviewers."
      },
      {
        "title": "Claims support",
        "text": "Data entry, pends and corrections."
      },
      {
        "title": "Provider service",
        "text": "Status inquiries and follow-up."
      },
      {
        "title": "Enrollment",
        "text": "Documents reviewed and indexed."
      },
      {
        "title": "Provider data",
        "text": "Directory and demographic updates."
      },
      {
        "title": "Backlog projects",
        "text": "Peak-period clean-up with a set end date."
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
    "heading": "Payer questions",
    "items": [
      {
        "title": "Do you make clinical authorization decisions?",
        "text": "No. We handle intake, completeness and routing. Decisions stay with your clinical staff."
      },
      {
        "title": "Can you scale for open enrollment?",
        "text": "Yes. We add people for the peak and scale back after."
      },
      {
        "title": "Do you work to our SLAs?",
        "text": "Yes. We report against your SLAs every day."
      },
      {
        "title": "Is there a long-term contract?",
        "text": "No. Projects can be short-term or ongoing."
      }
    ]
  },
  "related": {
    "heading": "Related work for provider-facing teams",
    "links": [
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      },
      {
        "name": "Credentialing & Payer Enrollment",
        "href": "/medical/credentialing"
      }
    ]
  },
  "cta": {
    "heading": "Clear the backlog without hiring for the peak.",
    "text": "Tell us your queues and volumes. The free operations review shows what capacity you'd need and how fast we can add it."
  },
  "reviewedBy": "the HBS payer operations team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Queues at 10:00",
    "caption": "Example payer, against daily targets.",
    "rows": [
      {
        "label": "Authorization items",
        "value": "312: on target",
        "tone": "ok"
      },
      {
        "label": "Provider inquiries",
        "value": "28 open",
        "tone": "plain"
      },
      {
        "label": "Backlog",
        "value": "47: down from 120",
        "tone": "ok"
      },
      {
        "label": "Enrollment documents",
        "value": "Behind: extra staff added",
        "tone": "bad"
      }
    ]
  },
  "ai": {
    "heading": "Queues sorted by machine, worked by people",
    "intro": "AI sorts and checks. People do the work your procedures require.",
    "rows": [
      {
        "task": "Authorization intake",
        "ai": "Checks requests for missing information and routes them.",
        "human": "Contacts providers for what's missing and passes complete requests to your reviewers."
      },
      {
        "task": "Queue reporting",
        "ai": "Counts volume and turnaround every hour.",
        "human": "Moves people between queues to meet your targets."
      }
    ]
  },
  "faqFirstGroup": "About payer support",
  "faqMore": [
    {
      "name": "Security",
      "items": [
        {
          "title": "How do you protect member data?",
          "text": "We work only in your systems, under a BAA, with access you control."
        },
        {
          "title": "Do you support Medicaid and Medicare Advantage plans?",
          "text": "Yes, following each program's rules and your procedures."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
