import { NextResponse } from "next/server";
import { validateHire, type HireInput } from "@/lib/hire/validation";
import { readJsonRequest } from "@/lib/security/request";

/**
 * Hire Now requests.
 * Re-checks the form on the server, drops bot submissions (honeypot), limits each
 * visitor to 5 requests in 10 minutes, and forwards the request to HIRE_WEBHOOK_URL
 * (your CRM, Zapier or email service). Set HIRE_WEBHOOK_SECRET to sign it.
 */
export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  const parsed = await readJsonRequest(req);
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.error }, { status: parsed.status });
  const b = (parsed.body && typeof parsed.body === "object" ? parsed.body : {}) as Partial<HireInput>;
  if (b.website) return NextResponse.json({ ok: true }); // bot

  const errors = validateHire(b);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const lead = {
    source: "hire-now",
    submitted_at: new Date().toISOString(),
    practice: b.practice,
    role: b.role,
    hours_per_week: Number(b.hours),
    start: b.start,
    software: b.software?.trim().slice(0, 120) || null,
    full_name: b.full_name!.trim(),
    email: b.email!.trim().toLowerCase(),
    phone: b.phone?.trim() || null,
    business_name: b.business_name!.trim(),
    notes: b.notes?.trim().slice(0, 1500) || null,
  };

  const url = process.env.HIRE_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true, dev: true });
    console.error("[hire] HIRE_WEBHOOK_URL is not set");
    return NextResponse.json({ ok: false, error: "Not configured" }, { status: 503 });
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.HIRE_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.HIRE_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[hire] forwarding failed:", (err as Error).message);
    return NextResponse.json({ ok: false, error: "Delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
