/**
 * MSOs & billing companies  (URL: /medical/mso-and-billing-companies)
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
  "slug": "mso-and-billing-companies",
  "name": "MSOs & billing companies",
  "metaTitle": "Back-Office Capacity for MSOs & Billing Companies | HBS",
  "metaDescription": "Add trained billing capacity in weeks, not months: claims, AR, denials, eligibility and posting worked in your systems, under your SOPs, optionally white-label.",
  "keyword": "outsourced billing for MSOs",
  "eyebrow": "For MSOs & billing companies",
  "h1": "Your backlog won't wait 90 days for a new hire",
  "intro": "Hiring and training a processor takes three to six months. New clients don't wait that long. We add trained people to your operation in weeks, working in your systems, to your SOPs and SLAs, under your name if you prefer.",
  "includedTitle": "Capacity you can add",
  "included": [
    "Claims, posting and AR",
    "Denials and appeals",
    "Eligibility and prior authorizations",
    "Credentialing support",
    "White-label available"
  ],
  "dayToDay": {
    "label": "Running a billing operation",
    "heading": "Where your capacity runs out",
    "rows": [
      {
        "when": "New client signs",
        "now": "They want to start in two weeks. You need three more people.",
        "withHbs": "Trained staff added in about two weeks, set up in your systems."
      },
      {
        "when": "Month-end",
        "now": "Posting falls behind and client reports are late.",
        "withHbs": "Extra posting capacity at month-end, scaled down after."
      },
      {
        "when": "A processor quits",
        "now": "Their queue sits until a replacement is trained.",
        "withHbs": "Our team picks up the queue while you hire, or instead of hiring."
      },
      {
        "when": "Client audit",
        "now": "Quality is uneven because new staff are still learning.",
        "withHbs": "Every item checked against your SOPs, with quality scores you can see."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "Adding capacity",
    "heading": "Hiring in-house vs adding an HBS team",
    "data": {
      "kind": "compare",
      "a": "Hire and train",
      "b": "Add HBS capacity",
      "items": [
        {
          "label": "Time to start",
          "a": "90–180 days to hire, plus training",
          "b": "About 14 days"
        },
        {
          "label": "Training",
          "a": "90–120 days to full speed",
          "b": "Trained before starting on your work"
        },
        {
          "label": "When volume drops",
          "a": "Fixed headcount",
          "b": "Scale down"
        },
        {
          "label": "Quality checks",
          "a": "Your leads' time",
          "b": "Sampled and scored every week"
        },
        {
          "label": "Your clients see",
          "a": "Your team",
          "b": "Your team (white-label optional)"
        }
      ],
      "note": "Figures from HBS's work with billing organizations."
    }
  },
  "stats": {
    "heading": "Billing operations, by the numbers",
    "items": [
      {
        "value": "14 days",
        "label": "average time to add capacity for a new client"
      },
      {
        "value": "95%+",
        "label": "quality scores on sampled work"
      },
      {
        "value": "98%",
        "label": "SLA compliance across processing categories"
      }
    ],
    "note": "Figures HBS reports from its work with MSOs and billing companies."
  },
  "checklist": {
    "label": "Inside your operation",
    "heading": "Work we do inside your operation",
    "items": [
      {
        "title": "Claims",
        "text": "Entry, scrubbing and submission."
      },
      {
        "title": "Payment posting",
        "text": "ERAs, EOBs and reconciliation."
      },
      {
        "title": "AR and denials",
        "text": "Follow-up, corrections and appeals."
      },
      {
        "title": "Eligibility and auths",
        "text": "Checks and requests for your clients' patients."
      },
      {
        "title": "Credentialing",
        "text": "Applications and follow-up for your clients' providers."
      },
      {
        "title": "Quality and reporting",
        "text": "Sampled QA and reports in your format."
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
    "heading": "MSO and billing company questions",
    "items": [
      {
        "title": "Can you work under our name?",
        "text": "Yes. White-label work is available; your clients deal with you."
      },
      {
        "title": "Do you follow our SOPs?",
        "text": "Yes. We work to your procedures and SLAs, in your systems."
      },
      {
        "title": "Can we scale down after a busy period?",
        "text": "Yes. Capacity goes up and down with your volume."
      },
      {
        "title": "Do you sign an NDA and BAA?",
        "text": "Yes: a mutual NDA and a BAA on every engagement."
      }
    ]
  },
  "related": {
    "heading": "Queues billing companies hand us most",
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
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      }
    ]
  },
  "cta": {
    "heading": "Add capacity before the backlog grows.",
    "text": "Tell us your volume and queues. The free review shows how many people you'd need and how fast we can start."
  },
  "reviewedBy": "the HBS operations team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Queues this morning",
    "caption": "Example billing company, with HBS capacity added.",
    "rows": [
      {
        "label": "Claims to enter",
        "value": "On track",
        "tone": "ok"
      },
      {
        "label": "ERAs to post",
        "value": "Cleared by noon",
        "tone": "ok"
      },
      {
        "label": "Denials backlog",
        "value": "Down 40% this week",
        "tone": "ok"
      },
      {
        "label": "New client go-live",
        "value": "Day 9 of 14",
        "tone": "plain"
      }
    ]
  },
  "ai": {
    "heading": "More done per person, still checked by people",
    "intro": "AI speeds up routine work. Your SOPs and our people decide the rest.",
    "rows": [
      {
        "task": "Routine processing",
        "ai": "Prepares claims, posting and work lists, so each person handles more.",
        "human": "A processor checks and completes each item to your SOP."
      },
      {
        "task": "Quality",
        "ai": "Samples work every day and flags errors by type.",
        "human": "A lead reviews the errors and retrains where needed."
      }
    ]
  },
  "faqFirstGroup": "About working with billing organizations",
  "faqMore": [
    {
      "name": "Set-up",
      "items": [
        {
          "title": "How fast can you start?",
          "text": "Usually about 14 days for a new team, depending on system access."
        },
        {
          "title": "Which systems do you work in?",
          "text": "Your billing system and clearinghouse, whatever they are."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "a"
};
