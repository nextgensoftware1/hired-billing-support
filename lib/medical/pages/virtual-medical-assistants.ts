/**
 * Virtual Medical Assistants  (URL: /medical/virtual-medical-assistants)
 *
 * All the words on this page live in this file. The layout is shared:
 * components/dental/DentalSubPage.tsx (used by Dental and Medical).
 * Text in [square brackets] needs a real fact before launch.
 */
import type { DentalPage } from "../types";
import type { Extras } from "../../dental/extras";

/** The page: headline, day-to-day problems, checklist, numbers, FAQ, closing. */
export const page: DentalPage = {
  "kind": "service",
  "section": "medical",
  "slug": "virtual-medical-assistants",
  "name": "Virtual Medical Assistants",
  "metaTitle": "Virtual Medical Assistants for Practices | HBS",
  "metaDescription": "Trained virtual medical assistants for inbox management, refills, referrals, scheduling and phones, working inside your EHR during your hours.",
  "keyword": "virtual medical assistant",
  "eyebrow": "Virtual medical assistants",
  "h1": "A virtual medical assistant who clears the inbox before you do",
  "intro": "Providers spend evenings on messages, refill requests and paperwork. A virtual medical assistant handles the administrative part of that work inside your EHR, during your hours, so the clinical decisions are all that's left for you.",
  "includedTitle": "What a virtual MA handles",
  "included": [
    "EHR inbox triage",
    "Refill requests prepared",
    "Referrals and records",
    "Scheduling and reminders",
    "Phones and patient messages"
  ],
  "quote": {
    "quote": "The inbox has 140 messages and clinic starts in ten minutes.",
    "by": "— A typical morning for a busy provider",
    "text": "Most of those messages don't need a provider. They need someone to sort them, prepare them, and put the few that do in front of the right person."
  },
  "dayToDay": {
    "label": "A provider's day",
    "heading": "Where the admin piles up",
    "rows": [
      {
        "when": "7:30 am",
        "now": "The EHR inbox is full of results, messages and refill requests.",
        "withHbs": "Your virtual MA has sorted it: urgent items first, routine ones prepared for signing."
      },
      {
        "when": "Midday",
        "now": "Referral paperwork waits because nobody has time to send records.",
        "withHbs": "Referrals are sent with the right records, and the receiving office is followed up."
      },
      {
        "when": "Afternoon",
        "now": "Patients call for appointment changes while the front desk checks people in.",
        "withHbs": "Calls and scheduling requests are handled by your virtual MA."
      },
      {
        "when": "9:47 pm",
        "now": "The provider is still in the EHR, finishing paperwork.",
        "withHbs": "The administrative work was done during the day. 2+ hours returned per provider."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "A day with a virtual MA",
    "heading": "One day, handled",
    "data": {
      "kind": "log",
      "items": [
        {
          "time": "7:00 am",
          "label": "Inbox",
          "text": "92 messages sorted. 6 urgent results flagged to the provider."
        },
        {
          "time": "8:30 am",
          "label": "Refills",
          "text": "14 refill requests prepared with last visit and labs, ready to sign."
        },
        {
          "time": "11:00 am",
          "label": "Referrals",
          "text": "5 referrals sent with records; 2 specialist offices called to confirm."
        },
        {
          "time": "2:00 pm",
          "label": "Phones",
          "text": "Appointment changes and patient questions handled; clinical questions routed."
        },
        {
          "time": "4:30 pm",
          "label": "Hand-off",
          "text": "End-of-day summary sent; nothing left in the shared queue."
        }
      ],
      "note": "An example day. Tasks follow your protocols and your EHR permissions."
    }
  },
  "stats": {
    "heading": "Virtual MAs, by the numbers",
    "items": [
      {
        "value": "2+ hrs",
        "label": "returned to each provider per day"
      },
      {
        "value": "10–14",
        "label": "business days to go live"
      },
      {
        "value": "100%",
        "label": "of clinical decisions left to your providers"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Day to day",
    "heading": "What your virtual medical assistant does",
    "items": [
      {
        "title": "Inbox triage",
        "text": "Messages, results and documents sorted and routed by your rules."
      },
      {
        "title": "Refill preparation",
        "text": "Requests checked against protocols and prepared for the provider to sign."
      },
      {
        "title": "Referrals",
        "text": "Referral orders sent with records, and followed up."
      },
      {
        "title": "Records requests",
        "text": "Outside records requested, received and filed in the chart."
      },
      {
        "title": "Scheduling",
        "text": "Appointments booked, changed and confirmed."
      },
      {
        "title": "Patient messages",
        "text": "Non-clinical questions answered; clinical ones routed to your team."
      },
      {
        "title": "Pre-visit prep",
        "text": "Forms, outside results and insurance details ready before the visit."
      },
      {
        "title": "Phone support",
        "text": "Overflow and lunch calls answered in your practice's name."
      }
    ]
  },
  "steps": {
    "heading": "Getting started",
    "items": [
      {
        "title": "We learn your workflow",
        "text": "Protocols, inbox rules and who handles what."
      },
      {
        "title": "Access and BAA",
        "text": "EHR access with the right permissions, under a signed BAA."
      },
      {
        "title": "Shadow week",
        "text": "Your virtual MA works alongside your team."
      },
      {
        "title": "Go live",
        "text": "Usually within 10–14 business days."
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
    "heading": "Virtual medical assistant questions",
    "items": [
      {
        "title": "Does a virtual MA make clinical decisions?",
        "text": "No. They prepare and route; your providers and clinical staff make every clinical decision."
      },
      {
        "title": "What hours do they work?",
        "text": "Your office hours, in your time zone. [Confirm your coverage options.]"
      },
      {
        "title": "Is it one person or a team?",
        "text": "You get a dedicated assistant who learns your practice, with backup cover when they're away."
      },
      {
        "title": "How is patient data protected?",
        "text": "We sign a BAA, use your EHR's own access controls, and every assistant is HIPAA trained."
      }
    ]
  },
  "related": {
    "heading": "Works well with",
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
        "name": "Credentialing & Payer Enrollment",
        "href": "/medical/credentialing"
      }
    ]
  },
  "cta": {
    "heading": "Get your evenings back.",
    "text": "Tell us what's filling your inbox. The free audit shows which tasks a virtual MA could take on, and what it would cost."
  },
  "reviewedBy": "the HBS virtual assistant team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Provider inbox, 7:45 am",
    "caption": "Example morning, sorted before clinic.",
    "rows": [
      {
        "label": "Urgent results",
        "value": "6 flagged for the provider",
        "tone": "bad"
      },
      {
        "label": "Refill requests",
        "value": "14 ready to sign",
        "tone": "ok"
      },
      {
        "label": "Referral paperwork",
        "value": "5 sent",
        "tone": "ok"
      },
      {
        "label": "Patient messages",
        "value": "22 answered or routed",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Assistants with better tools",
    "intro": "Your virtual MA uses AI to read and sort faster. Patients and providers always deal with a person.",
    "rows": [
      {
        "task": "Inbox",
        "ai": "Sorts incoming messages and documents by type and urgency.",
        "human": "Your virtual MA checks the sort, handles what's routine, and routes what's clinical."
      },
      {
        "task": "Refills",
        "ai": "Pulls the last visit, labs and protocol into each refill request.",
        "human": "Prepares it for the provider to approve. Nothing is approved without them."
      }
    ]
  },
  "faqFirstGroup": "About virtual medical assistants",
  "faqMore": [
    {
      "name": "Fitting in",
      "items": [
        {
          "title": "Will our staff feel replaced?",
          "text": "No. Virtual MAs take the administrative backlog so your in-office team can focus on patients in the room."
        },
        {
          "title": "Can we start with one provider?",
          "text": "Yes. Many practices start with one provider's inbox and add more."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "b"
};
