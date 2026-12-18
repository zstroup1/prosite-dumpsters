import { NextResponse } from "next/server";
import { Resend } from "resend";

import { formatQuoteRequest, parseQuoteRequest } from "@/lib/quote-request";

export async function POST(request: Request) {
  const respond = (body: object, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== new URL(request.url).origin)) return respond({ error: "Invalid request origin." }, 403);
  const contentType = request.headers.get("content-type");
  if (contentType && contentType.split(";")[0].trim().toLowerCase() !== "application/json") return respond({ error: "JSON is required." }, 415);
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > 65536)) return respond({ error: "Invalid request size." }, /^\d+$/.test(length) ? 413 : 400);
  const key = request.headers.get("idempotency-key");
  if (key && !/^[A-Za-z0-9_-]{16,80}$/.test(key)) return respond({ error: "Invalid request key." }, 400);
  let payload: unknown;

  try {
    const reader = request.body?.getReader();
    if (!reader) return respond({ error: "Invalid request." }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 65536) { await reader.cancel(); return respond({ error: "Request is too large." }, 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    payload = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return respond({ error: "Invalid request." }, 400);
  }

  const quote = parseQuoteRequest(payload);

  if (!quote) {
    return respond({ error: "Please provide valid quote request details." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Quote request email is not configured.");
    return respond({ error: "Email delivery is unavailable." }, 503);
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: ["zach@prositedumpsters.com"],
      ...(quote.email ? { replyTo: quote.email } : {}),
      subject: `New Quote Request - ${quote.service} - ${[quote.firstName, quote.lastName].filter(Boolean).join(" ")}`,
      text: formatQuoteRequest(quote),
    }, key ? { idempotencyKey: `prosite-quote-${key}` } : undefined);

    if (error) {
      console.error("Resend could not send quote request email.");
      return respond({ error: "Email delivery failed." }, 502);
    }
  } catch {
    console.error("Quote request email delivery failed.");
    return respond({ error: "Email delivery failed." }, 502);
  }

  return respond({ ok: true }, 200);
}
