/**
 * Article 28 facilities (NY)  (URL: /medical/article-28-facilities)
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
  "slug": "article-28-facilities",
  "name": "Article 28 facilities (NY)",
  "metaTitle": "Article 28 Facility Billing & No-Fault Claims, NY | HBS",
  "metaDescription": "Billing for New York Article 28 facilities, including No-Fault claims: medical necessity, IME denials and documentation handled before they become write-offs.",
  "keyword": "Article 28 billing New York",
  "eyebrow": "For New York Article 28 facilities",
  "h1": "Article 28 claims get a closer look. Yours should be ready for it.",
  "intro": "New York licenses hospitals, diagnostic and treatment centers and surgery centers under Article 28 of the Public Health Law. Their claims cost insurers more, so No-Fault carriers check them harder. A missing record or a weak necessity argument turns into a denial. We build the file before the claim goes out.",
  "includedTitle": "Built for Article 28 billing",
  "included": [
    "Facility and professional claims",
    "No-Fault claims and deadlines",
    "IME and medical-necessity denials",
    "Documentation checked before billing",
    "Workers' comp claims"
  ],
  "dayToDay": {
    "label": "A No-Fault claim",
    "heading": "Where Article 28 claims are lost",
    "rows": [
      {
        "when": "Claim sent",
        "now": "The claim goes out without the records the carrier will ask for.",
        "withHbs": "Records are checked and attached before the claim is sent."
      },
      {
        "when": "Carrier asks for more",
        "now": "Verification requests sit in the mail, and the deadline passes.",
        "withHbs": "Every request is logged with its deadline and answered on time."
      },
      {
        "when": "IME denial",
        "now": "The carrier cuts off treatment after an independent exam. The claim is written off.",
        "withHbs": "IME denials are reviewed, and arbitration or appeal is prepared when the record supports it."
      },
      {
        "when": "Medical necessity",
        "now": "The denial says treatment wasn't necessary. Nobody replies.",
        "withHbs": "Necessity is argued from the notes, with the treating provider's support."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One No-Fault claim",
    "heading": "The deadlines that decide a No-Fault claim",
    "sub": "New York No-Fault has strict time limits. Missing one can end the claim.",
    "white": true,
    "data": {
      "kind": "timeline",
      "items": [
        {
          "when": "Treatment",
          "what": "Documentation",
          "text": "Notes, orders and results complete for every visit.",
          "check": "Is the record complete?"
        },
        {
          "when": "Within 45 days",
          "what": "Claim sent",
          "text": "Claim sent to the No-Fault carrier with records.",
          "check": "Is it inside the filing limit?"
        },
        {
          "when": "Carrier review",
          "what": "Verification",
          "text": "Carrier asks for more records or an exam.",
          "check": "Has every request been answered on time?"
        },
        {
          "when": "Decision",
          "what": "Payment or denial",
          "text": "Paid at the fee schedule, or denied.",
          "check": "Is the denial reason one we can contest?"
        },
        {
          "when": "If denied",
          "what": "Arbitration or appeal",
          "text": "Case built from the record and filed.",
          "check": "Does the record support the treatment?"
        }
      ],
      "note": "Common New York No-Fault time limits. Check current regulations and carrier rules for each claim."
    }
  },
  "stats": {
    "heading": "Article 28 billing, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of No-Fault claims sent with records checked"
      },
      {
        "value": "0",
        "label": "verification deadlines left unlogged"
      },
      {
        "value": "2×",
        "label": "checks on every claim: AI first, then a person"
      }
    ],
    "note": "Our standard for every HBS medical client."
  },
  "checklist": {
    "label": "For Article 28 facilities",
    "heading": "What we take off your team",
    "items": [
      {
        "title": "Facility and professional billing",
        "text": "Claims on the right form for the service and payer."
      },
      {
        "title": "No-Fault",
        "text": "Claims, verification requests and deadlines tracked."
      },
      {
        "title": "Denials",
        "text": "IME, necessity and documentation denials reviewed and contested."
      },
      {
        "title": "Workers' comp",
        "text": "Claims, authorizations and carrier follow-up."
      },
      {
        "title": "Commercial and government payers",
        "text": "Billed and followed up as usual."
      },
      {
        "title": "Reporting",
        "text": "Open No-Fault claims by stage and deadline."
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
    "heading": "Article 28 questions",
    "items": [
      {
        "title": "What is an Article 28 facility?",
        "text": "A facility licensed by New York State under Article 28 of the Public Health Law, such as a hospital, diagnostic and treatment center or ambulatory surgery center."
      },
      {
        "title": "Do you handle No-Fault arbitration?",
        "text": "We prepare the record and the case. [Confirm whether you file arbitration directly or work with your attorneys.]"
      },
      {
        "title": "Why are Article 28 claims denied more?",
        "text": "They're paid at higher rates, so carriers review them more closely, especially for necessity and documentation."
      },
      {
        "title": "Are you based in New York?",
        "text": "Our office is in Nanuet, NY, and we work with New York providers every day."
      }
    ]
  },
  "related": {
    "heading": "Services Article 28 facilities use most",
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
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
      }
    ]
  },
  "cta": {
    "heading": "Stop writing off No-Fault claims.",
    "text": "The free review looks at your open and denied No-Fault claims and shows which can still be won."
  },
  "reviewedBy": "the HBS New York billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "No-Fault claims this week",
    "caption": "Example facility, tracked by deadline.",
    "rows": [
      {
        "label": "Claims sent",
        "value": "All within limits",
        "tone": "ok"
      },
      {
        "label": "Verification requests",
        "value": "6: all answered",
        "tone": "ok"
      },
      {
        "label": "IME denial",
        "value": "Being contested",
        "tone": "bad"
      },
      {
        "label": "Paid at fee schedule",
        "value": "11 claims",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "No deadline left to memory",
    "intro": "AI keeps every date. People build the case.",
    "rows": [
      {
        "task": "Deadlines",
        "ai": "Logs every claim, request and denial with its time limit.",
        "human": "Answers each one before the deadline, with the right records."
      },
      {
        "task": "Denials",
        "ai": "Sorts denials by reason and pulls the related records.",
        "human": "Decides which to contest and builds the argument."
      }
    ]
  },
  "faqFirstGroup": "About Article 28 billing",
  "faqMore": [
    {
      "name": "Facilities",
      "items": [
        {
          "title": "Do you bill on the UB-04 and CMS-1500?",
          "text": "Yes: facility and professional claims, each the way the payer requires."
        },
        {
          "title": "Do you work with surgery centers?",
          "text": "Yes, including Article 28 ambulatory surgery centers."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "b"
};
