/**
 * Care coordination & value-based care  (URL: /medical/care-coordination)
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
  "slug": "care-coordination",
  "name": "Care coordination & value-based care",
  "metaTitle": "Care Coordination & Value-Based Care Support | HBS",
  "metaDescription": "Back-office support for care coordination and value-based care teams: referrals tracked to completion, authorizations watched, and members followed up.",
  "keyword": "care coordination support services",
  "eyebrow": "For care coordination & value-based care teams",
  "h1": "Care coordination only works when nobody falls through the gaps",
  "intro": "A coordinator with 45 members can't track every referral, authorization and follow-up call by hand. Something gets missed, and in value-based care a missed follow-up costs twice: once in the patient's health, once in your quality scores. We take the tracking and outreach so your coordinators can coordinate.",
  "includedTitle": "The tracking behind good care",
  "included": [
    "Member outreach and reminders",
    "Referral tracking to completion",
    "Authorization monitoring",
    "Scheduling support",
    "Weekly gap reports"
  ],
  "dayToDay": {
    "label": "A coordinator's week",
    "heading": "Where members fall through the gaps",
    "rows": [
      {
        "when": "Referral sent",
        "now": "Nobody checks whether the patient booked the specialist.",
        "withHbs": "Every referral is tracked until the visit happens and the notes come back."
      },
      {
        "when": "Authorization",
        "now": "An approval expires before the next treatment.",
        "withHbs": "Expiring authorizations are flagged early and renewed."
      },
      {
        "when": "After discharge",
        "now": "The follow-up call doesn't happen within the week.",
        "withHbs": "Members are called on time, and problems go back to the coordinator."
      },
      {
        "when": "Care gaps",
        "now": "Overdue screenings are found at the end of the year.",
        "withHbs": "Gaps are reported every week, and members are contacted to book."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One referral",
    "heading": "From order to closed loop",
    "sub": "Every referral moves through these stages. Each one is tracked, and a stall is followed up.",
    "data": {
      "kind": "flow",
      "items": [
        {
          "when": "Day 0",
          "stage": "Referral sent",
          "text": "Order and records sent to the specialist."
        },
        {
          "when": "Day 2",
          "stage": "Authorization",
          "text": "Checked and requested if needed."
        },
        {
          "when": "Day 5",
          "stage": "Booked",
          "text": "Member called to confirm the appointment."
        },
        {
          "when": "Visit",
          "stage": "Attended",
          "text": "Attendance confirmed with the specialist."
        },
        {
          "when": "+7 days",
          "stage": "Notes back",
          "text": "Consult notes received and filed."
        },
        {
          "when": "Closed",
          "stage": "Loop closed",
          "text": "Coordinator told, and next steps noted."
        }
      ],
      "note": "Example timing. We follow your program's targets."
    }
  },
  "stats": {
    "heading": "Care coordination, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of referrals tracked until the loop is closed"
      },
      {
        "value": "7 days",
        "label": "between care-gap and referral reports, at most"
      },
      {
        "value": "2×",
        "label": "checks: AI flags, a person follows up"
      }
    ],
    "note": "Our standard for every HBS medical client."
  },
  "checklist": {
    "label": "Behind your coordinators",
    "heading": "The follow-up nobody has time for",
    "items": [
      {
        "title": "Outreach",
        "text": "Calls, texts and reminders to members."
      },
      {
        "title": "Referrals",
        "text": "Tracked from order to notes received."
      },
      {
        "title": "Authorizations",
        "text": "Requested, tracked and renewed before expiry."
      },
      {
        "title": "Eligibility",
        "text": "Coverage checked before services."
      },
      {
        "title": "Scheduling",
        "text": "Appointments booked and confirmed."
      },
      {
        "title": "Reporting",
        "text": "Referral, gap and outreach reports every week."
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
    "heading": "Care coordination questions",
    "items": [
      {
        "title": "Do you replace our care coordinators?",
        "text": "No. Clinical decisions stay with your team. We handle tracking, calls and paperwork."
      },
      {
        "title": "Do you work in our care management platform?",
        "text": "Yes. We work in your systems, so your records stay complete."
      },
      {
        "title": "Can you call members in other languages?",
        "text": "[Confirm which languages your team covers.]"
      },
      {
        "title": "How do you report progress?",
        "text": "Weekly reports on referrals, gaps and outreach, plus anything that needs a coordinator."
      }
    ]
  },
  "related": {
    "heading": "Care teams also use",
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
        "name": "MIPS Reporting",
        "href": "/medical/mips"
      }
    ]
  },
  "cta": {
    "heading": "Close every loop.",
    "text": "The free workflow review looks at your open referrals and authorizations and shows where members are slipping through."
  },
  "reviewedBy": "the HBS care coordination team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Today for one coordinator",
    "caption": "Example caseload of 45 members.",
    "rows": [
      {
        "label": "Members contacted",
        "value": "34",
        "tone": "ok"
      },
      {
        "label": "Referrals open",
        "value": "18 tracked",
        "tone": "plain"
      },
      {
        "label": "Authorizations",
        "value": "2 expiring: renewing",
        "tone": "bad"
      },
      {
        "label": "Discharge calls",
        "value": "All on time",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Nothing tracked by memory",
    "intro": "AI watches every referral and date. People make the calls.",
    "rows": [
      {
        "task": "Referrals",
        "ai": "Tracks every referral and flags any that stall.",
        "human": "Calls the member or specialist and moves it on."
      },
      {
        "task": "Care gaps",
        "ai": "Lists members with overdue screenings and visits.",
        "human": "Contacts members and books them in."
      }
    ]
  },
  "faqFirstGroup": "About care coordination support",
  "faqMore": [
    {
      "name": "Programs",
      "items": [
        {
          "title": "Do you support ACO and value-based contracts?",
          "text": "Yes. We support the outreach and tracking behind your quality measures."
        },
        {
          "title": "Can you help with MIPS too?",
          "text": "Yes. See MIPS reporting."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
