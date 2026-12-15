/**
 * Consultation form schema and validation. Used by the browser form AND the API route,
 * so both sides enforce the same rules.
 */
export const ORGANIZATION_TYPES = [
  'Home care agency',
  'Home health agency',
  'NEMT company',
  'Mental / behavioral health practice',
  'Assisted living facility',
  'Hospice / palliative care',
  'Physical therapy clinic',
  'DME supplier',
  'Mobile lab / phlebotomy',
  'Dental specialist',
  'Medical practice',
  'Rehabilitation center',
  'Other',
] as const;

export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah',
  'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
] as const;

export const LOCATION_OPTIONS = ['1', '2–3', '4–10', 'More than 10'] as const;
export const CONTACT_TIMES = ['Morning (9 a.m.–12 p.m.)', 'Afternoon (12–4 p.m.)', 'Late afternoon (4–6 p.m.)'] as const;

export const SERVICE_OPTIONS = [
  { value: 'referral_development', label: 'Referral development' },
  { value: 'intake_scheduling', label: 'Intake & scheduling' },
  { value: 'business_development', label: 'Dedicated coordinator' },
  { value: 'patient_acquisition', label: 'Patient advertising' },
  { value: 'billing_rcm', label: 'Billing & RCM' },
  { value: 'not_sure', label: 'Not sure yet' },
] as const;

/** Version this whenever the consent wording on the form changes (kept with each lead for TCPA records). */
export const CONSENT_VERSION = '2026-12-15';
export const CONSENT_TEXT =
  'I agree that Hired Billing Support may contact me by phone, email or text about this inquiry and related services. Consent is not a condition of purchase. Message and data rates may apply; reply STOP to opt out.';

export type ConsultationInput = {
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  organization_type: string;
  state: string;
  locations?: string;
  contact_time?: string;
  services: string[];
  message?: string;
  contact_consent: boolean;
  website?: string; // honeypot, must stay empty
};

export type FieldErrors = Partial<Record<keyof ConsultationInput, string>>;

export function normalizeUsPhone(raw: string): string | null {
  let d = String(raw ?? '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(d) ? d : null;
}

export function validateConsultation(v: Partial<ConsultationInput>): FieldErrors {
  const e: FieldErrors = {};
  const s = (x: unknown) => (typeof x === 'string' ? x.trim() : '');
  if (s(v.full_name).length < 2 || s(v.full_name).length > 100) e.full_name = 'Please enter your name.';
  if (s(v.business_name).length < 2 || s(v.business_name).length > 150) e.business_name = 'Please enter your business name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s(v.email)) || s(v.email).length > 150) e.email = 'Please enter a valid email.';
  if (!normalizeUsPhone(s(v.phone))) e.phone = 'Please enter a 10-digit US number.';
  if (!(ORGANIZATION_TYPES as readonly string[]).includes(s(v.organization_type))) e.organization_type = 'Please choose one.';
  if (!(US_STATES as readonly string[]).includes(s(v.state))) e.state = 'Please choose a state.';
  if (v.locations && !(LOCATION_OPTIONS as readonly string[]).includes(v.locations)) e.locations = 'Invalid option.';
  if (v.contact_time && !(CONTACT_TIMES as readonly string[]).includes(v.contact_time)) e.contact_time = 'Invalid option.';
  const allowed = SERVICE_OPTIONS.map((o) => o.value as string);
  if (!Array.isArray(v.services) || v.services.length === 0 || v.services.some((x) => !allowed.includes(x)))
    e.services = 'Please choose at least one.';
  if (typeof v.message === 'string' && v.message.length > 1500) e.message = 'Please keep this under 1,500 characters.';
  if (v.contact_consent !== true) e.contact_consent = 'Please confirm consent so we can respond.';
  return e;
}
