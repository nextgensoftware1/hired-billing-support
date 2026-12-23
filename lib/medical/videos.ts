/**
 * Video testimonials for the Medical section.
 *
 * Herma Thompson's video and its local poster. YouTube is optional; the local
 * video remains available when no YouTube id is configured.
 */
export const hermaVideo = {
  /** Her video is already on the live site. */
  src: "/pricing/Herma_casestudy.mp4",
  poster: "/pricing/herma-casestudy-poster.jpg",
  captions: "/pricing/Herma_casestudy.vtt",
  youtubeId: "", // optional: a YouTube id instead of the file above
  name: "Herma Thompson, PMHNP-BC",
  practice: "Thompson Mental Health",
  quote: "With HBS support, I can finally focus on what matters most—my patients.",
  transcript:
    "As an advanced practice nurse, I want to give my undivided attention to my clients and leave the billing to Hired Billing Support. I have been working with Hired Billing Support for approximately two years and I must say I'm able to render the services to my clients that they deserve because my billing is taken care of by professionals who I'm able to reach out to if I need and who support me on a daily basis at a rate which is just phenomenal. Hired Billing Support does what they say, and that's taking care of your billing and insurance needs, your credentialing, and making sure that your business is run as efficiently as possible.",
  /** Shown on the play button, e.g. "1:42". Leave empty if unknown. */
  duration: "",
};

/** Pages that show Herma's video, and the line introducing it on each */
export const hermaOn: Record<string, string> = {
  psychiatry: "A psychiatric nurse practitioner who works with HBS, in her own words.",
  "small-practices": "From a provider running her own practice, with HBS behind it.",
  "billing-rcm": "Hear it from a provider who works with HBS.",
  "virtual-medical-assistants": "Why time back matters, from a provider who works with HBS.",
};
