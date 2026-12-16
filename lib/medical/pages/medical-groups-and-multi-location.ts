/**
 * Medical groups & multi-location  (URL: /medical/medical-groups)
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
  "slug": "medical-groups",
  "name": "Medical groups & multi-location",
  "metaTitle": "Billing for Multi-Location Medical Groups | HBS",
  "metaDescription": "Revenue cycle support for medical groups and multi-location organizations: one standard workflow across sites, with reporting by location and provider.",
  "keyword": "multi-location medical group billing",
  "eyebrow": "For medical groups & multi-location organizations",
  "h1": "Twelve locations shouldn't mean twelve ways of billing",
  "intro": "As a group grows, each site keeps its own habits: different checks, different follow-up, different reports. Problems hide in the averages. We bring every location onto one workflow and show you each site's numbers separately.",
  "includedTitle": "One standard for every site",
  "included": [
    "One workflow across every location",
    "Reporting by site, provider and payer",
    "Credentialing for every new provider",
    "Old AR clean-up",
    "Capacity that grows with you"
  ],
  "dayToDay": {
    "label": "Running many sites",
    "heading": "Where groups lose control",
    "rows": [
      {
        "when": "Monday report",
        "now": "Group-wide AR looks fine. One site is 60 days behind and nobody sees it.",
        "withHbs": "Reports by location, so a struggling site shows up in the first week."
      },
      {
        "when": "New location",
        "now": "The new site is open, but providers aren't credentialed with half the payers.",
        "withHbs": "Credentialing starts with the lease, and every provider is tracked to approval."
      },
      {
        "when": "Staff turnover",
        "now": "A site loses its biller and claims stop for a month.",
        "withHbs": "Our team covers every site, so one person leaving doesn't stop billing."
      },
      {
        "when": "Payer changes",
        "now": "One site learns a new payer rule; the others keep getting denied.",
        "withHbs": "Fixes from one site are applied to all of them."
      }
    ]
  },
  "centrepiece": {
    "id": "generic",
    "label": "One Monday",
    "heading": "What a Monday looks like across twelve sites",
    "sub": "Every site follows the same steps, and the group sees them in one place.",
    "data": {
      "kind": "log",
      "items": [
        {
          "time": "6:30",
          "label": "Eligibility",
          "text": "Every site's scheduled patients checked before doors open."
        },
        {
          "time": "9:00",
          "label": "Claims",
          "text": "Friday's and the weekend's visits sent for all twelve sites."
        },
        {
          "time": "11:00",
          "label": "Payments",
          "text": "ERAs posted, and underpayments flagged by payer and site."
        },
        {
          "time": "13:00",
          "label": "Denials",
          "text": "Worked by reason; a fix found at one site applied to all."
        },
        {
          "time": "15:00",
          "label": "Credentialing",
          "text": "New providers and the newest site followed up with payers."
        },
        {
          "time": "17:00",
          "label": "Site report",
          "text": "AR, denials and claim lag by location, sent to managers."
        }
      ],
      "note": "Example day. Your schedule follows your sites and payers."
    }
  },
  "stats": {
    "heading": "Multi-location groups, by the numbers",
    "items": [
      {
        "value": "52 → 27",
        "label": "days in AR in 90 days, at a 12-location group"
      },
      {
        "value": "$240K",
        "label": "in 90+ day AR recovered for the same group"
      },
      {
        "value": "14–21",
        "label": "business days to onboard a multi-site organization"
      }
    ],
    "note": "Results HBS has published from its enterprise work. Onboarding time: our standard."
  },
  "checklist": {
    "label": "Across your locations",
    "heading": "What we run across your sites",
    "items": [
      {
        "title": "Revenue cycle",
        "text": "Charges, claims, posting and follow-up the same way at every site."
      },
      {
        "title": "Location reporting",
        "text": "Collections, AR, denials and clean-claim rate by site and provider."
      },
      {
        "title": "Credentialing",
        "text": "New providers and new sites enrolled and tracked."
      },
      {
        "title": "Old AR",
        "text": "Aged balances from every site worked down."
      },
      {
        "title": "Coding and audits",
        "text": "Regular audits by provider, with feedback."
      },
      {
        "title": "Operations",
        "text": "Written workflows for front desks at every location."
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
    "heading": "Medical group questions",
    "items": [
      {
        "title": "Do all our sites need the same EHR?",
        "text": "No. We work in whatever each site uses, and report on all of them together."
      },
      {
        "title": "Can you work alongside our in-house team?",
        "text": "Yes. Many groups keep a central team and use us for volume, backlogs or specific work."
      },
      {
        "title": "How do you report on each location?",
        "text": "Every report breaks figures down by location and provider, with a group summary on top."
      },
      {
        "title": "Can you handle an acquisition?",
        "text": "Yes. We bring new sites onto your workflow and clean up their old AR."
      }
    ]
  },
  "related": {
    "heading": "Group-wide services",
    "links": [
      {
        "name": "Medical Billing & RCM",
        "href": "/medical/billing-rcm"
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
    "heading": "See every site on one page.",
    "text": "The free operations review compares your locations side by side and shows where each one is losing money."
  },
  "reviewedBy": "the HBS enterprise team"
};

/** Design extras: animated hero panel, AI-with-humans rows, more FAQs, layout. */
export const extras: Extras = {
  "panel": {
    "kind": "list",
    "title": "Days in AR, by location",
    "caption": "Example group. One site needs attention.",
    "rows": [
      {
        "label": "Northside",
        "value": "26 days",
        "tone": "ok"
      },
      {
        "label": "Riverside",
        "value": "29 days",
        "tone": "ok"
      },
      {
        "label": "Downtown",
        "value": "58 days",
        "tone": "bad"
      },
      {
        "label": "Westfield (new)",
        "value": "Credentialing 80%",
        "tone": "plain"
      }
    ]
  },
  "ai": {
    "heading": "Every site watched the same way",
    "intro": "AI compares sites every day. People fix what it finds.",
    "rows": [
      {
        "task": "Site comparison",
        "ai": "Compares AR, denials and claim lag across locations every day.",
        "human": "A lead looks into any site falling behind and fixes the cause."
      },
      {
        "task": "Denial patterns",
        "ai": "Finds the same denial reason appearing at several sites.",
        "human": "Fixes it once and applies the fix everywhere."
      }
    ]
  },
  "faqFirstGroup": "About working with groups",
  "faqMore": [
    {
      "name": "Scale",
      "items": [
        {
          "title": "How many providers can you support?",
          "text": "From a handful to many dozens. Capacity is added as you grow."
        },
        {
          "title": "Do you sign a BAA for the whole organization?",
          "text": "Yes, one BAA covering every location."
        }
      ]
    }
  ],
  "dayStyle": "rows",
  "proofStrip": false,
  "layout": "a"
};
