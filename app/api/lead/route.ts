export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadBody = Record<string, unknown>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const SUBMISSION_TTL_MS = 24 * 60 * 60 * 1000;
const attempts = new Map<string, number[]>();
const completedSubmissions = new Map<string, number>();

const clip = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!
  );

function isRateLimited(request: Request) {
  const now = Date.now();
  const key =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const recentAttempts = (attempts.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recentAttempts.length >= RATE_LIMIT_MAX) return true;
  recentAttempts.push(now);
  attempts.set(key, recentAttempts);
  return false;
}

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return Response.json(
      { success: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: LeadBody;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 12_000) {
      return Response.json({ success: false, error: "Request is too large." }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
    }
    body = parsed as LeadBody;
  } catch {
    return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const lead = {
    name: clip(body.name, 120),
    organization: clip(body.organization, 160),
    email: clip(body.email, 160).toLowerCase(),
    phone: clip(body.phone, 40),
    state: clip(body.state, 100),
    service: clip(body.service, 160),
  };
  const submissionId = clip(body.submissionId, 80);
  const phoneDigits = lead.phone.replace(/\D/g, "");

  if (
    !lead.name ||
    !lead.organization ||
    !EMAIL_RE.test(lead.email) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    !lead.state ||
    !lead.service ||
    !/^[A-Za-z0-9._:-]{8,80}$/.test(submissionId)
  ) {
    return Response.json(
      { success: false, error: "Please provide complete and valid contact details." },
      { status: 400 }
    );
  }

  const now = Date.now();
  for (const [id, expiresAt] of completedSubmissions) {
    if (expiresAt <= now) completedSubmissions.delete(id);
  }
  if (completedSubmissions.has(submissionId)) {
    return Response.json({ success: true });
  }

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.LEAD_FROM_EMAIL?.trim();
  const to = process.env.LEAD_TO_EMAIL?.trim();
  if (!key || !from || !to) {
    console.error("[hbs-chat-lead] Email delivery is not configured.");
    return Response.json(
      { success: false, error: "Lead email delivery is not configured yet." },
      { status: 503 }
    );
  }

  const rows = Object.entries(lead)
    .map(
      ([label, value]) =>
        `<tr><th style="padding:6px 10px;text-align:left">${escapeHtml(label)}</th><td style="padding:6px 10px">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `New HBS chat inquiry: ${lead.name.replace(/[\r\n]+/g, " ")}`,
        html: `<h2>New HBS chat inquiry</h2><table>${rows}</table>`,
      }),
    });

    if (!response.ok) {
      console.error(`[hbs-chat-lead] Email provider returned ${response.status}.`);
      return Response.json(
        { success: false, error: "We couldn't send your request. Please contact HBS directly." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("[hbs-chat-lead] Email delivery failed:", error);
    return Response.json(
      { success: false, error: "We couldn't send your request. Please contact HBS directly." },
      { status: 502 }
    );
  }

  completedSubmissions.set(submissionId, now + SUBMISSION_TTL_MS);
  return Response.json({ success: true });
}
