import { COMPANY } from "@/config/company";

/**
 * Exact consent wording shown next to each checkbox.
 *
 * IMPORTANT: the API stores the version + full text with every submission,
 * so you can prove exactly what each person agreed to. If you change ANY
 * wording below, bump CONSENT_VERSION.
 */
export const CONSENT_VERSION = "2026-12-18.v1";

export const CONSENT_TEXT = {
  sms: `I agree to receive text messages from ${COMPANY.legalName} at the mobile number provided about my inquiry, scheduling, service updates and account notifications, and occasional service offers. Message frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of purchase.`,

  calls: `I agree that ${COMPANY.legalName} may call me and leave voicemails at the number provided, including calls that use automated dialing technology, prerecorded messages or an artificial or AI-generated voice, about my inquiry and its services, including marketing. Consent is not a condition of purchase. Calls may be recorded for quality and training. I can withdraw consent at any time by telling the caller, replying STOP to a text, emailing ${COMPANY.emails.general} or calling ${COMPANY.phones.support}.`,

  email: `Send me occasional emails with billing insights and service updates. I can unsubscribe at any time using the link in each email.`,

  submit: `By clicking "Send Message", you agree to our Terms of Service and acknowledge our Privacy Policy. We will reply to your inquiry by email or by phone. Checking a box above is not required.`,

  phiNotice: `For business inquiries only. Please do not include patient names, dates of birth, claim numbers, medical records or other protected health information (PHI). If our work requires PHI, we will sign a Business Associate Agreement (BAA) first.`,
} as const;

/** Read aloud by reps before recording verbal SMS consent on calls. */
export const VERBAL_SMS_SCRIPT = `Can ${COMPANY.shortName} text you at this number about scheduling, account updates and occasional service offers? Message frequency varies, message and data rates may apply, and you can reply STOP at any time. Do you agree?`;
