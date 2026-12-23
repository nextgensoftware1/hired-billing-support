/** Hire Now form: shared rules for the browser and the server. */
import { roles } from "@/lib/pricing";

export type HireInput = {
  practice: "dental" | "medical";
  role: string;
  hours: number;
  start: "asap" | "2-weeks" | "month" | "planning";
  software?: string;
  full_name: string;
  email: string;
  phone?: string;
  business_name: string;
  notes?: string;
  website?: string; // honeypot: must stay empty
};

export const HOURS = [20, 30, 40] as const;
export const STARTS = [
  { value: "asap", label: "As soon as possible" },
  { value: "2-weeks", label: "In the next 2 weeks" },
  { value: "month", label: "Within a month" },
  { value: "planning", label: "Just planning" },
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateHire(b: Partial<HireInput>) {
  const e: Partial<Record<keyof HireInput, string>> = {};
  if (b.practice !== "dental" && b.practice !== "medical") e.practice = "Choose dental or medical.";
  const list = b.practice === "medical" ? roles.medical : roles.dental;
  if (!b.role || !list.some((r) => r.id === b.role)) e.role = "Choose a role.";
  if (!HOURS.includes(Number(b.hours) as (typeof HOURS)[number])) e.hours = "Choose 20, 30 or 40 hours.";
  if (!STARTS.some((s) => s.value === b.start)) e.start = "Choose when you'd like to start.";
  if (!b.full_name || b.full_name.trim().length < 2) e.full_name = "Enter your name.";
  if (!b.email || !EMAIL.test(b.email.trim())) e.email = "Enter a valid work email.";
  if (b.phone && b.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit phone number, or leave it empty.";
  if (!b.business_name || b.business_name.trim().length < 2) e.business_name = "Enter your practice name.";
  if (b.notes && b.notes.length > 1500) e.notes = "Keep notes under 1,500 characters.";
  return e;
}
