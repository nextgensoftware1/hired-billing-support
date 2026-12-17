import Link from "next/link";
import { ROUTES } from "@/config/company";
import styles from "./compliance.module.css";

/**
 * Place at the top of the "Chat with HBS Support" widget, above the first message.
 * Also send this as the bot's FIRST message:
 *   "Hi, I'm the HBS virtual assistant (an automated AI tool). Please don't share
 *    patient information. Type 'agent' any time to reach a person."
 */
export default function ChatDisclaimer() {
  return (
    <p className={styles.chatNotice} role="note">
      You are chatting with an automated AI assistant, not a person. Responses may be inaccurate and are not
      professional advice. Do not share patient information. Chats are stored and may be reviewed.{" "}
      <Link href={ROUTES.privacy}>Privacy Policy</Link>
    </p>
  );
}

/** Use with your chat backend: refuse/strip messages that look like PHI before sending to the AI vendor. */
export const CHAT_PHI_PATTERNS: RegExp[] = [
  /\b\d{3}-\d{2}-\d{4}\b/, // SSN
  /\b(dob|date of birth)\b/i,
  /\b(mrn|medical record)\b/i,
  /\b(member|subscriber|policy)\s*(id|#|number)\b/i,
  /\b\d{1,2}\/\d{1,2}\/(19|20)\d{2}\b/, // dates like 03/14/1975
];

export const CHAT_PHI_REPLY =
  "For your patients' privacy, please don't share patient details in this chat. A team member can help you securely once a Business Associate Agreement is in place.";
