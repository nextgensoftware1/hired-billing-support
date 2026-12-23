import { ruthVideo } from "./dental/dental-main-page";
import { hermaVideo } from "./medical/videos";

/**
 * Success stories. Every fact and quote here comes from the clients' existing
 * case studies on hiredbillingsupport.com, from the client videos, or from figures
 * HBS supplied (Dr. Ruth's results). Nothing is invented: if a story has no figure,
 * it shows none.
 */

export type Story = {
  slug: string;
  practice: string;
  person: string;
  credentials: string;
  /** a short line about the provider */
  role: string;
  specialty: string;
  /** used by the filter on the Success Stories page */
  group: "dental" | "medical" | "behavioral";
  /** one line for the card */
  headline: string;
  lead: { quote: string; by?: string };
  /** the problem, in their words where we have them */
  before: { quote?: string; text: string };
  whatWeDid: string[];
  after: string[];
  /** real figures only */
  numbers?: { value: string; label: string }[];
  numbersNote?: string;
  /** more quotes from the same person */
  voices: string[];
  /** facts for the side panel */
  facts: { label: string; value: string }[];
  video?: {
    clip?: string;
    full?: string;
    clipPoster?: string;
    fullPoster?: string;
    fullCaptions?: string;
    transcript?: string;
    clipLabel?: string;
  };
  services: { name: string; href: string }[];
  initials: string;
  tone: "ink" | "mint" | "sand" | "sky";
};

export const stories: Story[] = [
  {
    slug: "dr-ruth-parkin-edwin",
    practice: "Edwin Dental Specialists",
    person: "Dr. Ruth Parkin-Edwin",
    credentials: "DMD, MS",
    role: "Periodontist, Diplomate of the American Board of Periodontology",
    specialty: "Periodontics",
    group: "dental",
    headline: "$1.2M in old AR recovered, and a front desk that answers every call",
    lead: { quote: "The support they gave me is priceless." },
    before: {
      text: "As the practice grew, manual billing meant more claim denials and slower cash flow. Phones and paperwork kept pulling the team away from patients.",
    },
    whatWeDid: [
      "Took over billing and claims, with standard workflows and coding checks before every claim",
      "Worked the old unpaid claims until they were paid or closed",
      "Handled calls and real-time scheduling with a trained remote front-desk team",
      "Verified insurance before visits, so fewer claims came back",
    ],
    after: [
      "Claims sent accurately and on time",
      "Fewer denials, through proper coding and verification",
      "Faster payments and steadier cash flow",
      "More appointments booked, because calls get answered",
    ],
    numbers: [
      { value: "$1.2M", label: "in unpaid insurance claims (AR) recovered" },
      { value: "$700K", label: "saved on staffing" },
      { value: "+30%", label: "more patients" },
      { value: "50–60%", label: "less than in-house staff, in her words" },
    ],
    numbersNote: "Results for Edwin Dental Specialists, as reported by HBS and Dr. Parkin-Edwin.",
    voices: [
      "Partnering with Hired Billing Support gave us peace of mind.",
      "HBS costs approximately 50% or 60% less.",
    ],
    facts: [
      { label: "Specialty", value: "Periodontics" },
      { label: "HBS handles", value: "Billing, AR, insurance verification, calls and scheduling" },
      { label: "Claim issues", value: "Answered within 48 hours" },
    ],
    video: {
      clip: "/pricing/Dr_Parkin.mp4",
      full: "/pricing/Dr_Parkin_casestudy.mp4",
      clipPoster: "/pricing/dr-parkin-pricing-poster.jpg",
      fullPoster: "/pricing/dr-parkin-casestudy-poster.jpg",
      fullCaptions: ruthVideo.captions,
      transcript: ruthVideo.transcript,
      clipLabel: "0:19",
    },
    services: [
      { name: "Dental billing & claims", href: "/dental/billing" },
      { name: "AR & denial recovery", href: "/dental/ar-denial-management" },
      { name: "Calls & front desk", href: "/dental/front-desk-support" },
    ],
    initials: "RP",
    tone: "ink",
  },
  {
    slug: "thompson-mental-health",
    practice: "Thompson Mental Health",
    person: "Herma Thompson",
    credentials: "PMHNP-BC",
    role: "Psychiatric mental health nurse practitioner",
    specialty: "Psychiatry & behavioral health",
    group: "behavioral",
    headline: "Two years in, billing is something she no longer thinks about",
    lead: { quote: "Working with HBS has been a game-changer." },
    before: {
      quote: "Mental health billing is complex and unforgiving.",
      text: "Billing errors and rejected claims kept coming back, and the paperwork took time she wanted to spend with patients.",
    },
    whatWeDid: [
      "Took over billing and claims as a partner, not just a claims processor",
      "Learned how her practice runs, so claims go out right the first time",
      "Stayed reachable every day for questions",
    ],
    after: [
      "More accurate billing and faster claims",
      "Payments that arrive sooner and more predictably",
      "Collections improved significantly",
      "Far less admin, and a calmer practice",
    ],
    voices: ["I can finally focus on what matters most—my patients."],
    facts: [
      { label: "Specialty", value: "Psychiatry & behavioral health" },
      { label: "With HBS", value: "2 years" },
      { label: "HBS handles", value: "Billing and claims" },
    ],
    video: {
      clip: "/pricing/Dr_Herma.mp4",
      full: "/pricing/Herma_casestudy.mp4",
      clipPoster: "/pricing/herma-pricing-poster.jpg",
      fullPoster: "/pricing/herma-casestudy-poster.jpg",
      fullCaptions: hermaVideo.captions,
      transcript: hermaVideo.transcript,
      clipLabel: "0:33",
    },
    services: [
      { name: "Psychiatry & behavioral health billing", href: "/medical/psychiatry" },
      { name: "Medical billing & RCM", href: "/medical/billing-rcm" },
    ],
    initials: "HT",
    tone: "mint",
  },
  {
    slug: "sheikh-internal-medicine",
    practice: "Sheikh Internal Medicine",
    person: "Dr. Afreen Sheikh",
    credentials: "MD",
    role: "Internal medicine physician",
    specialty: "Internal medicine",
    group: "medical",
    headline: "A paperwork backlog cleared, and staff back with patients",
    lead: { quote: "Remote staffing solution by HBS has freed the resources of the practice." },
    before: {
      text: "As patient numbers grew, her staff were overwhelmed by paperwork and billing errors, and a growing backlog started to affect patient care.",
    },
    whatWeDid: [
      "Added a remote team for billing and paperwork",
      "Fitted the support to how her practice already works",
      "Worked as part of her own team, day to day",
    ],
    after: [
      "Much less admin work for her staff",
      "More accurate billing",
      "Better collections and faster payments",
      "Happier staff and smoother days",
    ],
    voices: ["…truly felt like an extension of my own staff."],
    facts: [
      { label: "Specialty", value: "Internal medicine" },
      { label: "HBS handles", value: "Billing and administrative work" },
    ],
    services: [
      { name: "Medical billing & RCM", href: "/medical/billing-rcm" },
      { name: "Virtual medical assistants", href: "/medical/virtual-medical-assistants" },
    ],
    initials: "AS",
    tone: "sand",
  },
  {
    slug: "dr-layla-hassan",
    practice: "Genesis Internal Medicine",
    person: "Dr. Layla Hassan",
    credentials: "MD",
    role: "Lead physician, multi-provider practice",
    specialty: "Internal medicine",
    group: "medical",
    headline: "More providers, without more admin cost",
    lead: { quote: "With HBS support, we scaled up without extra admin costs." },
    before: {
      quote: "Managing billing and admin for multiple providers was a nightmare.",
      text: "As the practice added providers and patients, paperwork and billing grew faster than the team could keep up.",
    },
    whatWeDid: [
      "Put one remote team behind every provider",
      "Brought billing and admin into one shared workflow",
      "Stayed available and ahead of problems",
    ],
    after: [
      "Higher efficiency in every department",
      "Lower costs from simpler operations",
      "More accurate billing and faster claim processing",
      "Growth without extra admin cost",
    ],
    voices: [
      "Their remote team is always available, accurate, and proactive.",
      "With the help of HBS their support and expertise we have achieved a lot more in practice.",
    ],
    facts: [
      { label: "Specialty", value: "Internal medicine" },
      { label: "Practice", value: "Multiple providers" },
      { label: "HBS handles", value: "Billing and admin across providers" },
    ],
    services: [
      { name: "Medical groups & multi-location", href: "/medical/medical-groups" },
      { name: "Medical billing & RCM", href: "/medical/billing-rcm" },
    ],
    initials: "LH",
    tone: "sky",
  },
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
