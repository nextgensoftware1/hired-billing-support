// app/api/lead/route.js
// Sends lead notification email to hello@hiredbillingsupport.com via Resend

import { NextResponse } from "next/server";

const completedLeads = new Map();
const inFlightLeads = new Map();
const LEAD_DEDUPE_TTL_MS = 24 * 60 * 60 * 1000;

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request) {
  try {
    let lead;
    try {
      lead = await request.json();
    } catch {
      return NextResponse.json({ success: false, error: "Please submit a valid request." }, { status: 400 });
    }
    if (!lead || typeof lead !== "object" || Array.isArray(lead)) {
      return NextResponse.json({ success: false, error: "Please submit a valid request." }, { status: 400 });
    }

    const { name, organization, email, phone, state, service, conversation, submissionId } = lead;
    const requiredFields = [name, organization, email, phone, state, service];
    if (
      requiredFields.some((value) => typeof value !== "string" || !value.trim()) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      requiredFields.some((value) => value.length > 200) ||
      (conversation != null && (typeof conversation !== "string" || conversation.length > 10000)) ||
      (submissionId != null && (typeof submissionId !== "string" || submissionId.length > 100))
    ) {
      return NextResponse.json({ success: false, error: "Please check the required contact fields." }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ success: false, error: "Lead email service is not configured." }, { status: 500 });
    }

    const safeName = escapeHtml(name.trim());
    const safeOrganization = escapeHtml(organization.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeState = escapeHtml(state.trim());
    const safeService = escapeHtml(service.trim());
    const safeConversation = escapeHtml(conversation || "No conversation recorded.");

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; background: #f4f7fb; margin: 0; padding: 20px; }
    .card { background: white; border-radius: 12px; max-width: 560px; margin: 0 auto; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #1a6fa8, #0e4d7a); padding: 28px 32px; }
    .header h1 { color: white; margin: 0; font-size: 20px; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 13px; }
    .body { padding: 28px 32px; }
    .badge { display: inline-block; background: #dcfce7; color: #166534; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 20px; margin-bottom: 20px; }
    .field { margin-bottom: 16px; }
    .label { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 4px; }
    .value { font-size: 15px; color: #1e293b; font-weight: 500; }
    .divider { border: none; border-top: 1px solid #e8edf3; margin: 24px 0; }
    .convo { background: #f8fafc; border-radius: 8px; padding: 16px; font-size: 13px; color: #475569; line-height: 1.7; white-space: pre-wrap; max-height: 260px; overflow-y: auto; }
    .footer { background: #f8fafc; padding: 16px 32px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e8edf3; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>🔔 New Lead from HBS Chatbot</h1>
      <p>A visitor completed lead qualification on your website</p>
    </div>
    <div class="body">
      <div class="badge">✅ Lead Captured</div>
      <div class="field"><div class="label">Name</div><div class="value">${safeName}</div></div>
      <div class="field"><div class="label">Organization</div><div class="value">${safeOrganization}</div></div>
      <div class="field"><div class="label">Email</div><div class="value"><a href="mailto:${safeEmail}" style="color:#1a6fa8">${safeEmail}</a></div></div>
      <div class="field"><div class="label">Phone</div><div class="value">${safePhone}</div></div>
      <div class="field"><div class="label">State</div><div class="value">${safeState}</div></div>
      <div class="field"><div class="label">Service Needed</div><div class="value">${safeService}</div></div>
      <hr class="divider">
      <div class="label">Conversation Summary</div>
      <div class="convo">${safeConversation}</div>
    </div>
    <div class="footer">Sent by HBS Website Chatbot · hello@hiredbillingsupport.com</div>
  </div>
</body>
</html>`;

    const ip = (
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown"
    ).split(",")[0].trim();
    const idempotencyKey =
      typeof submissionId === "string" && submissionId.trim()
        ? `${ip}:${submissionId.trim()}`
        : null;
    const now = Date.now();
    for (const [key, timestamp] of completedLeads) {
      if (timestamp <= now - LEAD_DEDUPE_TTL_MS) completedLeads.delete(key);
    }

    if (idempotencyKey && completedLeads.has(idempotencyKey)) {
      return NextResponse.json({ success: true });
    }
    if (idempotencyKey && inFlightLeads.has(idempotencyKey)) {
      await inFlightLeads.get(idempotencyKey);
      return NextResponse.json({ success: true });
    }

    const delivery = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "HBS Chatbot <onboarding@resend.dev>",
        to: [process.env.LEAD_EMAIL || "hello@hiredbillingsupport.com"],
        subject: `New HBS Lead: ${name.trim().replace(/[\r\n]/g, " ")} — ${service.trim()}`,
        html,
      }),
    }).then(async (response) => {
      if (!response.ok) {
        const errorDetails = await response.text();
        console.error("Resend error:", errorDetails);
        throw new Error("Lead email could not be sent.");
      }
    });

    if (idempotencyKey) inFlightLeads.set(idempotencyKey, delivery);
    try {
      await delivery;
      if (idempotencyKey) completedLeads.set(idempotencyKey, Date.now());
      return NextResponse.json({ success: true });
    } finally {
      if (idempotencyKey) inFlightLeads.delete(idempotencyKey);
    }
  } catch (err) {
    console.error("Lead route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
