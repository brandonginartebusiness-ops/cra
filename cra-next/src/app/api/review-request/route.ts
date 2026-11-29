import { randomBytes } from "crypto";
import type { NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import {
  verifyLeadToken,
  createReviewConfirmation,
  verifyReviewConfirmation,
  sendReviewRequest,
} from "@/lib/reviewRequest";

export const maxDuration = 30;

const COOKIE_NAME = "cra_review_confirmation";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

function page(title: string, body: string, status = 200): Response {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${escapeHtml(title)}</title></head>
<body style="font-family:Arial,sans-serif;margin:0;padding:48px 20px;">
<main style="max-width:480px;margin:0 auto;line-height:1.6;">
  <h1 style="font-size:25.3px;margin:0 0 12px;">${escapeHtml(title)}</h1>
  <div style="font-size:17.25px;">${body}</div>
</main></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
    },
  });
}

function validLink(leadId: string, token: string): boolean {
  return /^[1-9]\d*$/.test(leadId) && Number.isSafeInteger(Number(leadId)) && verifyLeadToken(leadId, token);
}

function invalidLink(): Response {
  return page("Invalid or expired link", "This review-request link isn't valid. Open the original lead email and try again.", 403);
}

function alreadyRequested(): Response {
  return page("Already requested", "A review request is already recorded for this lead. No additional message was sent. Check provider activity to confirm delivery before asking the team to reset a failed request.");
}

async function getLead(leadId: number) {
  const { data, error } = await supabaseServer
    .from("leads")
    .select("id, full_name, phone, email, status")
    .eq("id", leadId)
    .abortSignal(AbortSignal.timeout(8_000))
    .single();
  if (error) throw new Error("Review lead lookup failed");
  return data;
}

function cookie(request: NextRequest, nonce: string, maxAge: number): string {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=${nonce}; HttpOnly; SameSite=Strict; Path=/api/review-request; Max-Age=${maxAge}${secure}`;
}

/** Email scanners and preview fetches may open this URL. GET never sends or updates anything. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const leadIdRaw = searchParams.get("lead") ?? "";
  const token = searchParams.get("t") ?? "";
  if (!validLink(leadIdRaw, token)) return invalidLink();

  try {
    const lead = await getLead(Number(leadIdRaw));
    if (!lead) return page("Lead not found", "We couldn't find that lead in the database.", 404);
    if (lead.status === "review_requested") {
      return alreadyRequested();
    }
    if (!lead.phone && !lead.email) return page("No contact information", "This lead has no phone or email on file.", 409);

    const nonce = randomBytes(32).toString("hex");
    const confirmation = createReviewConfirmation(leadIdRaw, nonce);
    if (!confirmation) return invalidLink();
    const channels = [lead.phone ? "text" : null, lead.email ? "email" : null].filter(Boolean).join(" and ");
    const response = page("Send a review request?", `
      <p>Send <strong>${escapeHtml(lead.full_name || "this client")}</strong> a Google review request by ${channels}?</p>
      <p>Only continue after the team has completed service for this client and confirmed that follow-up is appropriate.</p>
      <p>Opening this page has not sent a message.</p>
      <form method="post" action="/api/review-request">
        <input type="hidden" name="lead" value="${escapeHtml(leadIdRaw)}">
        <input type="hidden" name="t" value="${escapeHtml(token)}">
        <input type="hidden" name="confirmation" value="${escapeHtml(confirmation)}">
        <button type="submit" name="action" value="send" style="font:inherit;padding:12px 20px;cursor:pointer;">Send review request</button>
      </form>`);
    response.headers.set("Set-Cookie", cookie(request, nonce, 900));
    return response;
  } catch {
    console.error("[review-request] confirmation lookup unavailable");
    return page("Temporarily unavailable", "The database could not be reached. No message was sent. Please try again later.", 503);
  }
}

/** Sending requires an explicit same-origin form POST from a fresh confirmation page. */
export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      request.headers.get("sec-fetch-site") === "cross-site") {
    return page("Request blocked", "Open the link in the original lead email and confirm there.", 403);
  }
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return page("Invalid request", "Use the confirmation form in the original lead email.", 415);
  }
  if (Number(request.headers.get("content-length") || 0) > 4096) return invalidLink();

  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return invalidLink();
    const form = new URLSearchParams(raw);
    const leadIdRaw = form.get("lead") ?? "";
    const token = form.get("t") ?? "";
    const nonce = request.headers.get("cookie")?.split(";").map((part) => part.trim())
      .find((part) => part.startsWith(`${COOKIE_NAME}=`))?.slice(COOKIE_NAME.length + 1) ?? "";
    if (form.get("action") !== "send" || !validLink(leadIdRaw, token) ||
        !verifyReviewConfirmation(leadIdRaw, nonce, form.get("confirmation") ?? "")) return invalidLink();

    const leadId = Number(leadIdRaw);
    const lead = await getLead(leadId);
    if (!lead) return page("Lead not found", "We couldn't find that lead in the database.", 404);
    if (lead.status === "review_requested") {
      return alreadyRequested();
    }
    if (!lead.phone && !lead.email) return page("No contact information", "This lead has no phone or email on file.", 409);

    // Record the attempt BEFORE contacting providers. This conditional write is
    // the durable claim: concurrent clicks/instances cannot both send. Keep the
    // marker after an ambiguous provider timeout; an operator must inspect the
    // provider logs before resetting it rather than automatically messaging again.
    let claim = supabaseServer.from("leads").update({ status: "review_requested" }).eq("id", leadId);
    claim = lead.status === null ? claim.is("status", null) : claim.eq("status", lead.status);
    const { data: claimed, error: claimError } = await claim.select("id")
      .abortSignal(AbortSignal.timeout(8_000)).maybeSingle();
    if (claimError) {
      console.error("[review-request] could not record send attempt");
      return page("Request not sent", "The request could not be safely recorded in the database. No message was sent. Please try again later.", 503);
    }
    if (!claimed) return page("Lead changed", "Another request changed this lead. No message was sent from this submission. Reopen the original link to check its current status.", 409);

    const result = await sendReviewRequest({
      full_name: lead.full_name ?? "",
      phone: lead.phone ?? "",
      email: lead.email ?? "",
    });
    if (!result.sms && !result.email) {
      const response = page("Request not confirmed", "The messaging providers did not confirm acceptance. This attempt remains recorded to prevent duplicate messages. Ask the team to check provider activity before manually resetting it.", 502);
      response.headers.set("Set-Cookie", cookie(request, "", 0));
      return response;
    }
    const channels = [result.sms ? "text" : null, result.email ? "email" : null].filter(Boolean).join(" and ");
    const response = page("Review request accepted", `The messaging provider accepted a review request for <strong>${escapeHtml(lead.full_name || "the client")}</strong> by ${channels}. Acceptance does not confirm delivery.`);
    response.headers.set("Set-Cookie", cookie(request, "", 0));
    return response;
  } catch {
    console.error("[review-request] request could not be completed");
    const response = page("Request not confirmed", "We could not confirm completion. Check provider activity and the lead status before trying again.", 503);
    response.headers.set("Set-Cookie", cookie(request, "", 0));
    return response;
  }
}
