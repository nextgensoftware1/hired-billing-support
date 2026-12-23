import { NextResponse } from 'next/server';
import { readJsonRequest } from '@/lib/security/request';
import { CONSENT_TEXT, CONSENT_VERSION, normalizeUsPhone, validateConsultation, type ConsultationInput } from '@/lib/practice-growth/validation';

/**
 * Consultation request handler.
 * - Re-validates on the server with the same rules as the form.
 * - Drops honeypot submissions silently.
 * - Basic per-IP rate limit (in-memory: per server instance; use your edge/WAF or a shared store for stricter limits).
 * - Stores a consent record (text, version, timestamp, page) with the lead for TCPA purposes.
 * - Forwards to PRACTICE_GROWTH_WEBHOOK_URL (CRM, Zapier, HubSpot workflow, Slack, etc.).
 * Never send this payload to analytics or ad platforms.
 */
export const runtime = 'nodejs';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 });

  const parsed = await readJsonRequest(req);
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.error }, { status: parsed.status });
  const body = (parsed.body && typeof parsed.body === 'object' ? parsed.body : {}) as Partial<ConsultationInput> & { page?: string };

  if (body.website) return NextResponse.json({ ok: true }); // honeypot

  const errors = validateConsultation(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const lead = {
    source: 'practice-growth',
    submitted_at: new Date().toISOString(),
    page: typeof body.page === 'string' ? body.page.slice(0, 200) : '/practice-growth',
    full_name: body.full_name!.trim(),
    business_name: body.business_name!.trim(),
    email: body.email!.trim().toLowerCase(),
    phone: normalizeUsPhone(body.phone!)!,
    organization_type: body.organization_type,
    state: body.state,
    locations: body.locations ?? null,
    contact_time: body.contact_time ?? null,
    services: body.services,
    message: body.message?.trim().slice(0, 1500) ?? null,
    consent: { given: true, version: CONSENT_VERSION, text: CONSENT_TEXT, timestamp: new Date().toISOString(), user_agent: req.headers.get('user-agent')?.slice(0, 300) ?? null },
  };

  const url = process.env.PRACTICE_GROWTH_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[practice-growth] lead received (dev, no webhook configured):', { organization_type: lead.organization_type, services: lead.services });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error('[practice-growth] PRACTICE_GROWTH_WEBHOOK_URL is not set');
    return NextResponse.json({ ok: false, error: 'Not configured' }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.PRACTICE_GROWTH_WEBHOOK_SECRET ? { 'X-Webhook-Secret': process.env.PRACTICE_GROWTH_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error('[practice-growth] forwarding failed:', (err as Error).message); // no lead details in logs
    return NextResponse.json({ ok: false, error: 'Delivery failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
