import { NextResponse, type NextRequest } from "next/server";
import { COMPANY } from "@/config/company";
import { CONSENT_TEXT, CONSENT_VERSION } from "@/lib/consent-text";

/**
 * POST /api/contact
 *
 * 1. Validates the lead.
 * 2. Builds a CONSENT RECORD (exact text agreed to, version, timestamp, IP,
 *    user agent, page URL, phone) — this is your proof for TCPA / 10DLC audits.
 * 3. Delivers the lead + consent record:
 *      - by email through Resend (RESEND_API_KEY), and/or
 *      - to a webhook / CRM / database endpoint (CONSENT_WEBHOOK_URL).
 *
 * Keep consent records for at least 5 years.
 *
 * ENV VARS (see README):
 *   RESEND_API_KEY, LEAD_FROM_EMAIL, LEAD_TO_EMAIL, CONSENT_LOG_EMAIL, CONSENT_WEBHOOK_URL
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  role?: string;
  interest?: string;
  message?: string;
  website?: string; // honeypot
  consent?: { sms?: boolean; calls?: boolean; email?: boolean };
  variant?: string;
  source?: string | null;
  pageUrl?: string;
};

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success.
  if (body.website) return NextResponse.json({ ok: true });

  const fullName = clip(body.fullName, 120);
  const email = clip(body.email, 160);
  const message = clip(body.message, 3000);
  const sms = body.consent?.sms === true;
  const calls = body.consent?.calls === true;
  const emailOptIn = body.consent?.email === true;
  const phoneRaw = clip(body.phone, 30);
  const phone = phoneRaw ? normalizePhone(phoneRaw) : null;

  if (!fullName || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ ok: false, error: "Please complete the required fields." }, { status: 400 });
  }
  if ((sms || calls || body.variant === "call") && !phone) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid U.S. mobile number to receive texts or calls." },
      { status: 400 },
    );
  }

  const now = new Date().toISOString();
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const userAgent = clip(req.headers.get("user-agent"), 300);

  const consentRecord = {
    recordType: "hbs_consent_v1",
    brand: COMPANY.legalName,
    capturedAt: now,
    consentVersion: CONSENT_VERSION,
    method: "web_form_checkbox",
    pageUrl: clip(body.pageUrl, 500),
    formVariant: clip(body.variant, 20),
    source: clip(body.source, 60) || null,
    ip,
    userAgent,
    name: fullName,
    email,
    phone,
    sms: { granted: sms, text: sms ? CONSENT_TEXT.sms : null },
    calls: { granted: calls, text: calls ? CONSENT_TEXT.calls : null },
    emailMarketing: { granted: emailOptIn, text: emailOptIn ? CONSENT_TEXT.email : null },
    termsAcknowledged: { text: CONSENT_TEXT.submit },
  };

  const lead = {
    fullName,
    email,
    phone,
    company: clip(body.company, 160),
    role: clip(body.role, 100),
    interest: clip(body.interest, 80),
    message,
  };

  const results = await Promise.allSettled([sendEmails(lead, consentRecord), postWebhook({ lead, consentRecord })]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);

  // Always keep a server log line as a last-resort audit trail.
  console.info("[hbs-consent]", JSON.stringify(consentRecord));

  if (!delivered) {
    console.error("[hbs-contact] No delivery channel succeeded", results);
    return NextResponse.json(
      { ok: false, error: `We couldn't send your message. Please email ${COMPANY.emails.general}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}

async function sendEmails(lead: Record<string, unknown>, consent: Record<string, unknown>): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  const to = process.env.LEAD_TO_EMAIL;
  if (!key || !from || !to) return false;

  const rows = Object.entries(lead)
    .map(([k, v]) => `<tr><td style="padding:4px 8px"><b>${esc(k)}</b></td><td style="padding:4px 8px">${esc(String(v ?? ""))}</td></tr>`)
    .join("");
  const html = `<h2>New website inquiry</h2><table>${rows}</table>
<h3>Consent record</h3><pre style="white-space:pre-wrap;font-size:12px">${esc(JSON.stringify(consent, null, 2))}</pre>`;

  const send = (recipient: string, subject: string, content: string) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [recipient], subject, html: content, reply_to: String(lead.email || "") }),
    }).then((r) => r.ok);

  const jobs = [send(to, `Website inquiry: ${String(lead.fullName)}`, html)];
  const logTo = process.env.CONSENT_LOG_EMAIL;
  if (logTo) {
    jobs.push(
      send(
        logTo,
        `[Consent log] ${String(lead.email)} ${String(consent.capturedAt)}`,
        `<pre style="white-space:pre-wrap;font-size:12px">${esc(JSON.stringify(consent, null, 2))}</pre>`,
      ),
    );
  }
  const out = await Promise.all(jobs);
  return out[0];
}

async function postWebhook(payload: unknown): Promise<boolean> {
  const url = process.env.CONSENT_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CONSENT_WEBHOOK_SECRET ? { "X-HBS-Secret": process.env.CONSENT_WEBHOOK_SECRET } : {}),
    },
    body: JSON.stringify(payload),
  });
  return res.ok;
}
