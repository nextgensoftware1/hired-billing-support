/**
 * Neurology  (URL: /medical/neurology)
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
  "slug": "neurology",
  "name": "Neurology",
  "metaTitle": "Neurology Billing & Coding Services | HBS",
  "metaDescription": "Neurology billing for EEG, EMG and nerve conduction studies, Botox for chronic migraine, and the prior authorizations neurology depends on.",
  "keyword": "neurology billing services",
  "eyebrow": "For neurology practices",
  "h1": "Neurology billing, down to the last nerve and the last unit",
  "intro": "Neurology tests are billed by the number of nerves studied, the hours of EEG recorded and the units of drug injected. Each detail has a rule, and each rule is a place for a claim to fail. We code from the report, count everything, and get the authorizations approved first.",
  "includedTitle": "Counted from the report",
  "included": [
    "EEG, including long-term monitoring",
    "EMG and nerve conduction studies",
    "Botox for chronic migraine",
    "Infusion and specialty drug authorizations",
    "Sleep studies"
  ],
  "dayToDay": {
    "label": "A neurology week",
    "heading": "Where neurology claims fail",
    "rows": [
      {
        "when": "Nerve conduction study",
        "now": "The NCS is billed by the wrong number of studies.",
        "withHbs": "NCS codes are set by the number of nerve studies in the report, with EMG add-ons."
      },
      {
        "when": "Botox for migraine",
        "now": "The injection is billed, the drug units and wastage aren't documented.",
        "withHbs": "Units given and discarded are documented and billed with the right modifier."
      },
      {
        "when": "Long-term EEG",
        "now": "Monitoring hours don't match the codes billed.",
        "withHbs": "Set-up, recording and review are billed by the hours in the report."
      },
      {
        "when": "Infusion therapy",
        "now": "The first infusion happens before the authorization is approved.",
        "withHbs": "Specialty drug authorizations are approved before the infusion is scheduled."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "What we count",
    "heading": "The details neurology claims depend on",
    "data": {
      "kind": "cards",
      "items": [
        {
          "title": "Routine EEG",
          "code": "95816 / 95819",
          "points": [
            "Awake and drowsy, or awake and asleep",
            "Recording time documented"
          ]
        },
        {
          "title": "Long-term EEG",
          "code": "Set-up, recording, review",
          "points": [
            "Billed by hours and days recorded",
            "Video and technologist monitoring documented"
          ]
        },
        {
          "title": "Nerve conduction",
          "code": "95907–95913",
          "points": [
            "Coded by the number of studies",
            "Each nerve listed in the report"
          ]
        },
        {
          "title": "Needle EMG",
          "code": "95885 / 95886",
          "points": [
            "Add-on codes with nerve conduction",
            "Limbs studied documented"
          ]
        },
        {
          "title": "Botox, chronic migraine",
          "code": "64615 + drug units",
          "points": [
            "Units given and wasted documented",
            "JW / JZ modifier as required"
          ]
        },
        {
          "title": "Sleep studies",
          "code": "Polysomnography",
          "points": [
            "In-lab vs home test rules",
            "Authorization before the study"
          ]
        }
      ],
      "note": "Code ranges as commonly applied. Payer policies decide the details."
    }
  },
  "stats": {
    "heading": "Neurology billing, by the numbers",
    "items": [
      {
        "value": "100%",
        "label": "of test claims counted against the report before billing"
      },
      {
        "value": "2×",
        "label": "checks on every claim: AI first, then a coder"
      },
      {
        "value": "22 days",
        "label": "average days in AR across our medical clients, from a 47-day baseline"
      }
    ],
    "note": "Results HBS reports across its medical clients. Other figures: our standard for every client."
  },
  "checklist": {
    "label": "Tests, drugs and approvals",
    "heading": "Studies counted, drugs billed, approvals in hand",
    "items": [
      {
        "title": "Diagnostic testing",
        "text": "EEG, EMG and NCS coded from the report, with counts and add-ons right."
      },
      {
        "title": "Botox and infusions",
        "text": "Drug units, wastage and administration codes billed together."
      },
      {
        "title": "Authorizations",
        "text": "Botox, infusions, imaging and sleep studies approved before scheduling."
      },
      {
        "title": "Visit coding",
        "text": "E/M levels set from medical decision-making or time."
      },
      {
        "title": "Hospital work",
        "text": "Inpatient consults and EEG reads captured and billed."
      },
      {
        "title": "Denials",
        "text": "Test and drug denials corrected or appealed."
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
    "heading": "Neurology billing questions",
    "items": [
      {
        "title": "Do you bill long-term video EEG?",
        "text": "Yes, by the set-up, recording and review components and the hours documented."
      },
      {
        "title": "Can you handle Botox authorizations?",
        "text": "Yes. We submit the authorization with the headache history the payer asks for and track renewals for each cycle."
      },
      {
        "title": "Do you bill sleep studies?",
        "text": "Yes, including authorization and the in-lab versus home test rules."
      },
      {
        "title": "Do you code from our test reports?",
        "text": "Yes. Tests are coded from the report, so counts and components match what was done."
      }
    ]
  },
  "related": {
    "heading": "Neurology practices also lean on",
    "links": [
      {
        "name": "Prior Authorization & Eligibility",
        "href": "/medical/prior-authorization"
      },
      {
        "name": "Medical Coding & Audits",
        "href": "/medical/coding-audits"
      },
      {
        "name": "AR & Denial Management",
        "href": "/medical/ar-denial-management"
      }
    ]
  },
  "cta": {
    "heading": "Get every study paid as it was done.",
    "text": "The free audit compares a sample of test reports with what was billed, and shows what was miscounted or missed."
  },
  "reviewedBy": "the HBS neurology billing team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Botox for chronic migraine, cycle 3",
    "caption": "Example patient, checked before the visit.",
    "rows": [
      {
        "label": "Authorization",
        "value": "Approved through June",
        "tone": "ok"
      },
      {
        "label": "Units documented",
        "value": "155 given",
        "tone": "ok"
      },
      {
        "label": "Wastage",
        "value": "Documented, JW modifier",
        "tone": "ok"
      },
      {
        "label": "Next cycle",
        "value": "Renewal sent early",
        "tone": "plain"
      }
    ]
  },
  "ai": {
    "heading": "Counts checked by machine, decisions by people",
    "intro": "Neurology claims fail on counts. AI counts; a coder decides.",
    "rows": [
      {
        "task": "Test coding",
        "ai": "Reads EEG, EMG and NCS reports and counts studies, hours and limbs.",
        "human": "A coder checks the count against the report and sets the codes."
      },
      {
        "task": "Drug billing",
        "ai": "Matches injected units and wastage in the note to the claim.",
        "human": "Confirms the modifier and sends the claim."
      }
    ]
  },
  "faqFirstGroup": "About neurology billing",
  "faqMore": [
    {
      "name": "Specialty drugs",
      "items": [
        {
          "title": "Do you handle infusion therapy billing?",
          "text": "Yes: drug, administration and authorization together."
        },
        {
          "title": "What about buy-and-bill drugs?",
          "text": "We bill the drug and administration, and track payments against your cost."
        }
      ]
    }
  ],
  "dayStyle": "tabs",
  "proofStrip": false,
  "layout": "b"
};
