/**
 * Dental practice software (PMS / EHR) HBS works in.
 *
 * LOGOS: put each vendor's official logo file in /public/logos/<slug>.svg
 * (or .png). Get it from the vendor's press or partner kit, and check their
 * trademark guidelines: say "works with", not "partner", unless you are a
 * certified partner. Until a file exists, the product name shows as text.
 *
 * Confirm this list with the team and remove systems you don't actively support.
 */
export const dentalSoftware = [
  // `height` balances each logo's visual weight in the strip (px on desktop)
  { slug: "dentrix", name: "Dentrix", height: 26 },
  { slug: "eaglesoft", name: "Eaglesoft", height: 46 },
  { slug: "open-dental", name: "Open Dental", height: 40 },
  { slug: "curve-dental", name: "Curve Dental", height: 60 },
  { slug: "dentrix-ascend", name: "Dentrix Ascend" },
  { slug: "denticon", name: "Denticon" },
  { slug: "carestack", name: "CareStack" },
  { slug: "tab32", name: "tab32" },
] as const;

/** Shown on the orthodontics page in addition to the list above; verify support before launch. */
export const orthoSoftware = [
  { slug: "dolphin", name: "Dolphin" },
  { slug: "cloud-9", name: "Cloud 9" },
  { slug: "orthotrac", name: "OrthoTrac" },
] as const;

/**
 * EHR / practice management systems shown on the Medical pages.
 */
export const medicalSoftware = [
  { slug: "athenahealth", name: "athenahealth", logo: "/assets/medical/athena.png" },
  { slug: "eclinicalworks", name: "eClinicalWorks", logo: "/assets/medical/eclinicalworks.png" },
  { slug: "nextgen", name: "NextGen", logo: "/assets/medical/nextgen.png" },
  { slug: "advancedmd", name: "AdvancedMD", logo: "/assets/medical/advancedmd.png" },
  { slug: "tebra", name: "Tebra (Kareo)", logo: "/assets/medical/tebra.png" },
  { slug: "drchrono", name: "DrChrono", logo: "/assets/medical/drchrono.png" },
  { slug: "epic", name: "Epic", logo: "/assets/medical/Epic.png" },
  { slug: "oracle-health", name: "Oracle Health (Cerner)", logo: "/assets/medical/Oracle_health.jfif" },
] as const;
