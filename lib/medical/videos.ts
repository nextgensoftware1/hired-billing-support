/**
 * Video testimonials for the Medical section.
 *
 * Herma Thompson's video: paste its YouTube id below (the part after "v=" in the
 * link, e.g. "dQw4w9WgXcQ"). Until then, pages show her written quote in the same spot.
 */
export const hermaVideo = {
  /** Her video is already on the live site (used on the case study page) */
  src: "/pricing/Herma_casestudy.mp4",
  youtubeId: "", // optional: a YouTube id instead of the file above
  name: "Herma Thompson, PMHNP-BC",
  practice: "Thompson Mental Health",
  quote: "With HBS support, I can finally focus on what matters most—my patients.",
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
