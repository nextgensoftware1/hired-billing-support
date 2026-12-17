import { COMPANY } from "@/config/company";

/**
 * Exact consent wording shown on the forms.
 *
 * IMPORTANT: the API stores the version + full text with every submission,
 * so you can prove exactly what each person agreed to. If you change ANY
 * wording below, bump CONSENT_VERSION.
 */
export const CONSENT_VERSION = "2026-12-18.v2";

export const CONSENT_TEXT = {
  /** The one checkbox on every lead form. Required by carriers for 10DLC. */
  sms: `I agree to receive text messages from ${COMPANY.legalName} at the mobile number provided about my inquiry, scheduling, service updates and account notifications, and occasional service offers. Message frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of purchase.`,

  /** Shown ONLY on the "Request a call" form, above the SMS box. */
  calls: `I agree that ${COMPANY.legalName} may call me and leave voicemails at the number provided, including calls that use automated technology, prerecorded messages or an AI-generated voice, about my inquiry and its services, including marketing. Consent is not a condition of purchase. Calls may be recorded. I can opt out at any time by telling the caller or emailing ${COMPANY.emails.general}.`,

  /** Line above the submit button. {button} is replaced with the button label. */
  submit: `By clicking "{button}", you agree to our Terms of Service and acknowledge our Privacy Policy. We may also send occasional email updates; you can unsubscribe at any time. Checking a box above is not required.`,

  phiNotice: `For business inquiries only. Please do not include patient names, dates of birth, claim numbers, medical records or other protected health information. If our work requires PHI, we will sign a Business Associate Agreement (BAA) first.`,
} as const;

export const submitText = (button: string) => CONSENT_TEXT.submit.replace("{button}", button);

/** Read aloud by reps before recording verbal SMS consent on calls. */
export const VERBAL_SMS_SCRIPT = `Can ${COMPANY.shortName} text you at this number about scheduling, account updates and occasional service offers? Message frequency varies, message and data rates may apply, and you can reply STOP at any time. Do you agree?`;
