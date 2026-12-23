/**
 * Checks for form endpoints (/api/hire, /api/practice-growth).
 * - Same-origin only: a form on another website can't post to ours.
 * - JSON only, and at most 16 KB, so oversized or odd requests are refused early.
 */
const MAX_BYTES = 16 * 1024;

export async function readJsonRequest(req: Request): Promise<{ ok: true; body: unknown } | { ok: false; status: number; error: string }> {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return { ok: false, status: 403, error: "Forbidden" };
  }
  if (req.headers.get("sec-fetch-site") === "cross-site") return { ok: false, status: 403, error: "Forbidden" };
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return { ok: false, status: 415, error: "Send JSON" };
  }
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_BYTES) return { ok: false, status: 413, error: "Too large" };
  const text = await req.text();
  if (text.length > MAX_BYTES) return { ok: false, status: 413, error: "Too large" };
  try {
    return { ok: true, body: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON" };
  }
}
