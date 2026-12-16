/**
 * AR & Denial Management  (URL: /medical/ar-denial-management)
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
  "slug": "ar-denial-management",
  "name": "AR & Denial Management",
  "metaTitle": "Medical AR Follow-Up & Denial Management | HBS",
  "metaDescription": "We work your medical AR every day: payer calls, corrected claims and appeals, organized by denial reason so the same denial stops coming back.",
  "keyword": "denial management services",
  "eyebrow": "Medical AR & denial management",
  "h1": "Denial management that fixes the cause, not just the claim",
  "intro": "Resubmitting a denied claim gets it paid once. Finding out why it was denied stops it happening again. We work your AR every day, sorted by denial reason, and report back on what keeps going wrong.",
  "includedTitle": "What we work",
  "included": [
    "Daily AR follow-up by age",
    "Denials sorted by reason code",
    "Corrected claims and appeals",
    "Old AR clean-up projects",
    "Root-cause reporting"
  ],
  "dayToDay": {
    "label": "The life of a denial",
    "heading": "Why the same denials keep coming back",
    "rows": [
      {
        "when": "The denial",
        "now": "A remittance says CO-16. It goes into a work queue nobody owns.",
        "withHbs": "It's on that day's list, sorted by value and filing deadline."
      },
      {
        "when": "The fix",
        "now": "Someone resubmits it without finding out what was missing.",
        "withHbs": "We find what the payer needs, correct the claim, and resubmit it once."
      },
      {
        "when": "The appeal",
        "now": "Medical-necessity denials are written off because appeals take too long.",
        "withHbs": "We write the appeal with the records that support it, and track it to a decision."
      },
      {
        "when": "Next month",
        "now": "The same denial shows up on twenty more claims.",
        "withHbs": "We report the cause and fix it at the source: registration, coding or authorization."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "Denial reasons",
    "heading": "The denials we see most, and what we do",
    "sub": "Claim adjustment reason codes (CARC) tell you why a claim wasn't paid. Each one has a different fix.",
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "Missing information",
          "code": "CO-16",
          "points": [
            "Find what's missing from the remark code",
            "Correct and resubmit",
            "Fix the intake step that missed it"
          ]
        },
        {
          "title": "No authorization",
          "code": "CO-197",
          "points": [
            "Check for a retro-authorization option",
            "Appeal with records where it applies",
            "Tighten the prior-auth check"
          ]
        },
        {
          "title": "Not medically necessary",
          "code": "CO-50",
          "points": [
            "Pull the notes that support necessity",
            "Written appeal to the payer",
            "Peer-to-peer requested when needed"
          ]
        },
        {
          "title": "Timely filing",
          "code": "CO-29",
          "points": [
            "Look for proof of timely submission",
            "Appeal with clearinghouse reports"
          ]
        },
        {
          "title": "Duplicate claim",
          "code": "CO-18",
          "points": [
            "Check whether the original paid",
            "Correct instead of resending"
          ]
        },
        {
          "title": "Bundled service",
          "code": "CO-97",
          "points": [
            "Check the NCCI edit",
            "Modifier only when the note supports it"
          ]
        }
      ],
      "note": "Common examples. Remark codes and payer rules decide the exact fix."
    }
  },
  "stats": {
    "heading": "AR, by the numbers",
    "items": [
      {
        "value": "22 days",
        "label": "average days in AR, down from a 47-day baseline"
      },
      {
        "value": "100%",
        "label": "of open claims tracked against each payer's filing deadline"
      },
      {
        "value": "6",
        "label": "common denial reasons each fixed at the source"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Recovery work",
    "heading": "How unpaid claims get paid",
    "items": [
      {
        "title": "Daily follow-up",
        "text": "Claims worked by age, value and filing deadline, every day."
      },
      {
        "title": "Payer calls and portals",
        "text": "Claim status checked, and what's missing found out, with every call noted."
      },
      {
        "title": "Corrected claims",
        "text": "Coding, demographic or modifier errors fixed and resubmitted once."
      },
      {
        "title": "Written appeals",
        "text": "Appeals built from the clinical record, tracked to a decision."
      },
      {
        "title": "Old AR clean-up",
        "text": "A project to work claims your team has given up on, while they're still recoverable."
      },
      {
        "title": "Credit balances",
        "text": "Overpayments found and resolved, including refunds owed."
      },
      {
        "title": "Root-cause reports",
        "text": "Denials grouped by reason and source, so they stop recurring."
      },
      {
        "title": "Write-off control",
        "text": "Nothing written off without a reason you can see."
      }
    ]
  },
  "steps": {
    "heading": "Starting with a free AR review",
    "items": [
      {
        "title": "Send your aging report",
        "text": "And a denial report, if you have one."
      },
      {
        "title": "We sort it",
        "text": "By value, age, payer and denial reason."
      },
      {
        "title": "We work it daily",
        "text": "Calls, corrections and appeals."
      },
      {
        "title": "We report",
        "text": "Recovered, pending, closed, and why."
      }
    ]
  },
  "proof": [],
  "faq": {
    "heading": "AR and denial questions",
    "items": [
      {
        "title": "How far back can you recover claims?",
        "text": "It depends on each payer's timely filing and appeal limits. The free audit shows which claims are still worth working."
      },
      {
        "title": "Do you only work denials, or all unpaid claims?",
        "text": "All of them. Many unpaid claims were never denied: they're missing, stuck or waiting on information."
      },
      {
        "title": "Will you fix the cause of denials?",
        "text": "Yes. Every month we show which denials come from registration, coding or authorization, and what to change."
      },
      {
        "title": "Can you take on a one-time clean-up?",
        "text": "Yes. Many practices start with a clean-up project and keep us on for daily follow-up."
      }
    ]
  },
  "related": {
    "heading": "Stop AR from building up again",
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
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
      }
    ]
  },
  "cta": {
    "heading": "Find out what's still recoverable.",
    "text": "Send us your AR aging summary. The free audit shows what can be recovered and what's causing your denials, within five business days."
  },
  "reviewedBy": "the HBS AR recovery team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "bars",
    "title": "Days in AR, before and after",
    "caption": "Share of AR by age. Example practice after onboarding.",
    "bars": [
      {
        "label": "0–30 days",
        "before": 41,
        "after": 63
      },
      {
        "label": "31–60 days",
        "before": 22,
        "after": 21
      },
      {
        "label": "61–90 days",
        "before": 14,
        "after": 9
      },
      {
        "label": "90+ days",
        "before": 23,
        "after": 7
      }
    ]
  },
  "ai": {
    "heading": "AI sorts the denials. People get them paid.",
    "intro": "The hard part of AR is the volume. AI handles the sorting and drafting; people make the calls, the corrections and the decisions.",
    "rows": [
      {
        "task": "Daily work list",
        "ai": "Groups denials by reason code and sorts open claims by value, age and filing deadline.",
        "human": "Calls payers, corrects claims, and notes every step on the account."
      },
      {
        "task": "Appeals",
        "ai": "Drafts the appeal from the denial reason and the clinical notes.",
        "human": "Edits it, attaches the right records, and sends it. Nothing goes out unread."
      }
    ]
  },
  "faqFirstGroup": "About AR and denials",
  "faqMore": [
    {
      "name": "Reporting",
      "items": [
        {
          "title": "What will we see each month?",
          "text": "Recovered amounts, AR by age and payer, denials by reason, and what changed at the source."
        },
        {
          "title": "How is a write-off approved?",
          "text": "Only with a documented reason, and above an amount you set, only with your OK."
        },
        {
          "title": "Do you handle patient AR too?",
          "text": "Yes, if you want us to: statements, reminders and friendly calls in your practice's name."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "a"
};
