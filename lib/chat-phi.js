export const CHAT_PHI_PATTERNS = [
  /\b\d{3}-\d{2}-\d{4}\b/,
  /\b(dob|date of birth)\b/i,
  /\b(mrn|medical record)\b/i,
  /\b(member|subscriber|policy)\s*(id|#|number)\b/i,
  /\b\d{1,2}\/\d{1,2}\/(19|20)\d{2}\b/,
];

export const CHAT_PHI_REPLY =
  "For your patients' privacy, please don't share patient details in this chat. A team member can help you securely once a Business Associate Agreement is in place.";
