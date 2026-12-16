/**
 * Psychiatry & behavioral health  (URL: /medical/psychiatry)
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
  "slug": "psychiatry",
  "name": "Psychiatry & behavioral health",
  "metaTitle": "Psychiatry & Behavioral Health Billing Services | HBS",
  "metaDescription": "Billing for psychiatrists, PMHNPs and therapists: psychotherapy time codes, E/M add-ons, telehealth rules and behavioral health carve-outs handled correctly.",
  "keyword": "behavioral health billing services",
  "eyebrow": "For psychiatry & behavioral health",
  "h1": "Behavioral health billing that respects the session, and the clock",
  "intro": "Mental health claims are paid on minutes, add-on codes and telehealth rules that change by payer. A 52-minute session billed as 53 is a denial; an E/M billed without its add-on is lost money. We know where the lines are.",
  "includedTitle": "Built around the 50-minute hour",
  "included": [
    "Psychotherapy and E/M add-on coding",
    "Telehealth place of service and modifiers",
    "Behavioral health carve-out plans",
    "Authorizations for ongoing care",
    "Superbills for out-of-network patients"
  ],
  "quote": {
    "quote": "I became a psychiatric nurse practitioner to treat patients, not to fight with insurance companies.",
    "by": "— A feeling every behavioral health provider knows",
    "text": "Behavioral health billing has its own rules: session time, add-on codes, separate mental health plans. When they're missed, claims come back weeks later and the provider ends up doing billing at night."
  },
  "dayToDay": {
    "label": "Where claims go wrong",
    "heading": "Small details that decide whether a session is paid",
    "rows": [
      {
        "when": "Session time",
        "now": "A 50-minute session is billed as 90837, which needs 53 minutes or more.",
        "withHbs": "Time is checked against the note: 90834 for 38–52 minutes, 90837 for 53 or more."
      },
      {
        "when": "Med management + therapy",
        "now": "The E/M is billed, the psychotherapy add-on isn't.",
        "withHbs": "E/M with 90833, 90836 or 90838 when the note documents both, with separate time for therapy."
      },
      {
        "when": "Telehealth",
        "now": "Sessions from the patient's home go out with the wrong place of service.",
        "withHbs": "POS 10 or 02 and modifier 95 applied the way each payer requires."
      },
      {
        "when": "The patient's plan",
        "now": "The claim goes to the medical plan; mental health is carved out to another company.",
        "withHbs": "Carve-out plans are found at verification, so the claim goes to the right payer first time."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "The codes that matter",
    "heading": "Behavioral health coding, done right",
    "sub": "These are the codes most behavioral health claims are built on, and what each needs in the note.",
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "Diagnostic evaluation",
          "code": "90791 / 90792",
          "points": [
            "90792 when medical services are included",
            "One per episode, per most payers' rules"
          ]
        },
        {
          "title": "Psychotherapy",
          "code": "90832 / 90834 / 90837",
          "points": [
            "16–37, 38–52 and 53+ minutes",
            "Start and stop time, or total time, in the note"
          ]
        },
        {
          "title": "Therapy with E/M",
          "code": "90833 / 90836 / 90838",
          "points": [
            "Add-on codes billed with the E/M",
            "Therapy time separate from E/M work"
          ]
        },
        {
          "title": "Interactive complexity",
          "code": "90785",
          "points": [
            "Only when the note explains the barrier",
            "Not billed with every session"
          ]
        },
        {
          "title": "Collaborative care",
          "code": "99492–99494",
          "points": [
            "Monthly psychiatric collaborative care",
            "Time tracked by the care manager"
          ]
        },
        {
          "title": "Telehealth",
          "code": "POS 10 / 02, modifier 95",
          "points": [
            "Patient's home vs other site",
            "Each payer's own telehealth policy"
          ]
        }
      ],
      "note": "Code ranges and rules as commonly applied. Each payer's policy decides the details."
    }
  },
  "stats": {
    "heading": "Behavioral health billing, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of session times checked against the note before billing"
      },
      {
        "value": "2×",
        "label": "checks on every claim: AI first, then a person"
      },
      {
        "value": "98%",
        "label": "first-pass clean-claim rate across our medical clients"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Session to payment",
    "heading": "From intake to the last session of the year",
    "items": [
      {
        "title": "Session coding",
        "text": "Psychotherapy, E/M and add-on codes set from the note and the minutes."
      },
      {
        "title": "Telehealth claims",
        "text": "Place of service and modifiers by payer."
      },
      {
        "title": "Carve-out plans",
        "text": "Behavioral health plans found and billed correctly."
      },
      {
        "title": "Authorizations",
        "text": "Ongoing treatment authorizations tracked, so sessions aren't billed past the approved count."
      },
      {
        "title": "Out-of-network",
        "text": "Superbills for patients who claim back themselves."
      },
      {
        "title": "Denials",
        "text": "Time, modifier and authorization denials corrected and appealed."
      }
    ]
  },
  "proof": [
    {
      "kind": "quote",
      "quote": "With HBS support, I can finally focus on what matters most—my patients.",
      "name": "Herma Thompson, PMHNP-BC",
      "role": "Thompson Mental Health"
    }
  ],
  "faq": {
    "heading": "Behavioral health billing questions",
    "items": [
      {
        "title": "Do you work with solo therapists and PMHNPs?",
        "text": "Yes. Many of the behavioral health providers we support are solo or small group practices."
      },
      {
        "title": "Can you bill for group therapy?",
        "text": "Yes, including 90853, with each patient's attendance documented."
      },
      {
        "title": "Do you handle superbills for out-of-network patients?",
        "text": "Yes. We prepare superbills with the codes and details insurers need."
      },
      {
        "title": "How do you protect therapy notes?",
        "text": "We only see what billing needs. Psychotherapy notes stay with the provider, and everything is covered by our BAA."
      }
    ]
  },
  "related": {
    "heading": "Where behavioral health practices start",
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
        "name": "Virtual Medical Assistants",
        "href": "/medical/virtual-medical-assistants"
      }
    ]
  },
  "cta": {
    "heading": "Get back to your patients.",
    "text": "The free audit reviews a month of sessions and shows where time, add-on or telehealth rules are costing you."
  },
  "reviewedBy": "the HBS behavioral health billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Tuesday's sessions",
    "caption": "Example day, checked before billing.",
    "rows": [
      {
        "label": "10:00 telehealth, 55 min",
        "value": "90837, POS 10",
        "tone": "ok"
      },
      {
        "label": "11:30 med check + therapy",
        "value": "99214 + 90833",
        "tone": "ok"
      },
      {
        "label": "1:00 session, 50 min",
        "value": "90834, not 90837",
        "tone": "bad"
      },
      {
        "label": "3:00 new patient",
        "value": "90792",
        "tone": "ok"
      }
    ]
  },
  "ai": {
    "heading": "Every session checked, every claim reviewed",
    "intro": "AI reads the session note and the minutes in seconds. A person who knows behavioral health decides the code.",
    "rows": [
      {
        "task": "Session coding",
        "ai": "Reads the note for session time and services and suggests codes and add-ons.",
        "human": "A coder checks the time and documentation, and confirms the code."
      },
      {
        "task": "Authorizations",
        "ai": "Counts sessions used against each patient's approved visits.",
        "human": "Requests more visits before the authorization runs out."
      }
    ]
  },
  "faqFirstGroup": "About behavioral health billing",
  "faqMore": [
    {
      "name": "Telehealth",
      "items": [
        {
          "title": "Do telehealth rules differ by payer?",
          "text": "Yes. Place of service, modifiers and audio-only rules vary. We follow each payer's current policy."
        },
        {
          "title": "Can you bill audio-only sessions?",
          "text": "Where the payer covers them, with the modifiers and documentation they require."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "a"
};
