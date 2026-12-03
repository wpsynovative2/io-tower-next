import { validateEnquiry } from "@/lib/enquiry";

/**
 * Receives enquiry form submissions, validates them and forwards them to the
 * Google Apps Script web app, which appends a row to the Google Sheet and emails the sales team.
 *
 * Env:
 *   GOOGLE_SCRIPT_URL    – the Apps Script web app "/exec" URL
 *   GOOGLE_SCRIPT_SECRET – must match the SHARED_SECRET script property
 */

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
  if (!isRecord(body)) {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;
  if (!scriptUrl || !secret) {
    console.error("[enquiry] GOOGLE_SCRIPT_URL or GOOGLE_SCRIPT_SECRET is not set");
    return Response.json({ ok: false, error: "Enquiry service is not configured" }, { status: 503 });
  }

  const { name, mobile, email, interest } = result.data;
  const payload = {
    secret,
    name,
    mobile,
    email,
    interest,
    consent: "Yes",
    sourcePage: request.headers.get("referer") ?? "",
    userAgent: request.headers.get("user-agent") ?? "",
  };

  try {
    // Apps Script answers with a 302 to googleusercontent.com; fetch follows it as a GET, which is expected.
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    const text = await res.text();
    let reply: unknown = null;
    try {
      reply = JSON.parse(text);
    } catch {
      // Non-JSON reply (e.g. an HTML error or login page) is handled below.
    }

    if (!res.ok || !isRecord(reply) || reply.ok !== true) {
      console.error("[enquiry] Apps Script rejected the enquiry", res.status, text.slice(0, 300));
      return Response.json({ ok: false, error: "Could not deliver enquiry" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[enquiry] Apps Script request failed", error);
    return Response.json({ ok: false, error: "Could not deliver enquiry" }, { status: 502 });
  }
}
