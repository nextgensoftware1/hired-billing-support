/**
 * MIPS Reporting  (URL: /medical/mips)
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
  "slug": "mips",
  "name": "MIPS Reporting",
  "metaTitle": "MIPS Reporting & Quality Payment Program Help | HBS",
  "metaDescription": "MIPS reporting for small and mid-size practices: measure selection, data checks and submission for every category, aiming above the 75-point threshold.",
  "keyword": "MIPS reporting services",
  "eyebrow": "MIPS & quality reporting",
  "h1": "MIPS reporting, without the year-end scramble",
  "intro": "Under MIPS, a final score below 75 points means a Medicare payment cut. Most practices only look at their measures in December. We track them all year, so you know your score before CMS does.",
  "includedTitle": "What we cover",
  "included": [
    "Eligibility and reporting options",
    "Measure selection",
    "Quality data checks all year",
    "Improvement activities and Promoting Interoperability",
    "Submission and documentation"
  ],
  "dayToDay": {
    "label": "A MIPS year",
    "heading": "Why MIPS scores slip",
    "rows": [
      {
        "when": "January",
        "now": "Last year's measures are reused without checking they still suit the practice.",
        "withHbs": "Measures are chosen for this year, based on what your practice actually does."
      },
      {
        "when": "Mid-year",
        "now": "Nobody checks whether the data being captured will count.",
        "withHbs": "Data completeness and performance are checked every quarter."
      },
      {
        "when": "Fall",
        "now": "Improvement activities are remembered too late to complete the 90 days.",
        "withHbs": "Activities are planned early, with documentation kept as you go."
      },
      {
        "when": "Submission",
        "now": "The score arrives months later, and it's below the threshold.",
        "withHbs": "You see an estimated score before submission, and what moved it."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "How your score is built",
    "heading": "The four MIPS performance categories",
    "sub": "For the 2026 performance year, each category's weight in your final score:",
    "white": true,
    "data": {
      "kind": "weights",
      "items": [
        {
          "label": "Quality",
          "pct": 30
        },
        {
          "label": "Cost",
          "pct": 30
        },
        {
          "label": "Promoting Interoperability",
          "pct": 25
        },
        {
          "label": "Improvement Activities",
          "pct": 15
        }
      ],
      "note": "2026 performance year weights from the CMS final rule. CMS may reweight categories for some practices, such as small practices."
    }
  },
  "stats": {
    "heading": "MIPS, by the numbers",
    "items": [
      {
        "value": "75",
        "label": "points: the 2026 performance threshold to avoid a negative adjustment"
      },
      {
        "value": "±9%",
        "label": "the range of Medicare Part B payment adjustments"
      },
      {
        "value": "4",
        "label": "times a year we check your measures and data"
      }
    ],
    "note": "Threshold and adjustment range: CMS, 2026 performance year. Quarterly checks: our standard for every MIPS client."
  },
  "checklist": {
    "label": "All year",
    "heading": "What MIPS reporting with HBS covers",
    "items": [
      {
        "title": "Eligibility",
        "text": "Who in your practice is MIPS-eligible, and whether to report as individuals or a group."
      },
      {
        "title": "Reporting option",
        "text": "Traditional MIPS or an MVP, whichever suits your specialty."
      },
      {
        "title": "Measure selection",
        "text": "Quality measures chosen for what you document and where you score best."
      },
      {
        "title": "Data checks",
        "text": "Data completeness and performance reviewed every quarter."
      },
      {
        "title": "Improvement activities",
        "text": "Planned, completed and documented on time."
      },
      {
        "title": "Promoting Interoperability",
        "text": "Measures and attestations prepared with your EHR data."
      },
      {
        "title": "Submission",
        "text": "Data submitted before the CMS deadline, with confirmation kept."
      },
      {
        "title": "Feedback review",
        "text": "Your final score and feedback reviewed, with a plan for next year."
      }
    ]
  },
  "proof": [],
  "faq": {
    "heading": "MIPS questions",
    "items": [
      {
        "title": "What is the MIPS performance threshold for 2026?",
        "text": "75 points. CMS has kept it at 75 through the 2028 performance year. Scores below it lead to a negative payment adjustment."
      },
      {
        "title": "Do we have to report MIPS?",
        "text": "It depends on your Medicare volume and clinician type. We check eligibility for each clinician before you decide anything."
      },
      {
        "title": "Can you help with MVPs?",
        "text": "Yes. If an MIPS Value Pathway fits your specialty, we compare it with traditional MIPS before you choose."
      },
      {
        "title": "Which EHRs do you work with for MIPS?",
        "text": "Most certified EHRs, including athenahealth, eClinicalWorks, NextGen and Epic."
      }
    ]
  },
  "related": {
    "heading": "The data behind a good score",
    "links": [
      {
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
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
    "heading": "Know your MIPS score before CMS does.",
    "text": "The free review checks your eligibility, measures and current data, and estimates where you stand."
  },
  "reviewedBy": "the HBS quality reporting team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "MIPS check, end of Q2",
    "caption": "Example practice. Estimated, not a CMS score.",
    "rows": [
      {
        "label": "Quality measures",
        "value": "6 tracked, data complete",
        "tone": "ok"
      },
      {
        "label": "Improvement activities",
        "value": "2 under way",
        "tone": "plain"
      },
      {
        "label": "Promoting Interoperability",
        "value": "1 measure below target",
        "tone": "bad"
      },
      {
        "label": "Estimated final score",
        "value": "Above 75 points",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "All-year tracking, checked by a person",
    "intro": "MIPS rewards practices that watch their data all year. AI does the watching; a person decides what to do about it.",
    "rows": [
      {
        "task": "Measure tracking",
        "ai": "Pulls measure data from your EHR each quarter and flags measures falling behind.",
        "human": "Reviews the gaps with your team and fixes how the data is captured."
      },
      {
        "task": "Score estimate",
        "ai": "Estimates your category scores from the current data.",
        "human": "Checks the estimate and recommends changes while there's still time."
      }
    ]
  },
  "faqFirstGroup": "About MIPS reporting",
  "faqMore": [
    {
      "name": "Working with us",
      "items": [
        {
          "title": "When should we start?",
          "text": "As early in the performance year as possible. Measures and improvement activities need time to show results."
        },
        {
          "title": "Do you guarantee a score?",
          "text": "No one can. We show you where you stand each quarter and what will move the score."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
