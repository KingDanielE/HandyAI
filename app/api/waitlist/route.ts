import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/content/translations";
import { rateLimit } from "@/lib/rate-limit";
import { HONEYPOT_FIELD, validateWaitlist, type WaitlistResponse } from "@/lib/validation";
import { getWaitlistAdapter } from "@/lib/waitlist";

const MAX_BODY_BYTES = 4_096;

function json(body: WaitlistResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "bad_request" }, 415);
  }

  const limit = rateLimit(clientIp(req));
  if (!limit.allowed) {
    return json({ ok: false, error: "rate_limited" }, 429, { "Retry-After": String(limit.retryAfterSec) });
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json({ ok: false, error: "bad_request" }, 413);
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot filled in: pretend it worked so the bot moves on, but store nothing.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim() !== "") {
    return json({ ok: true }, 200);
  }

  const result = validateWaitlist(body);
  if (!result.ok) {
    return json({ ok: false, error: "validation", fields: result.errors }, 400);
  }

  const locale = typeof body.locale === "string" && isLocale(body.locale) ? body.locale : defaultLocale;

  try {
    await getWaitlistAdapter().save({
      ...result.data,
      locale,
      submittedAt: new Date().toISOString(),
      source: "landing-page",
    });
  } catch (err) {
    console.error("[waitlist] Failed to save signup:", err);
    return json({ ok: false, error: "server" }, 502);
  }

  return json({ ok: true }, 200);
}
