import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { verifyEventSignature } from "@/lib/event-signature";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = process.env.EVENT_INGESTION_SECRET;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!secret || !url || !key) {
    return NextResponse.json({ error: "Event ingestion is disabled until the private store and signing secret are configured." }, { status: 503 });
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }
  const declaredLength = Number(request.headers.get("content-length") || "0");
  if (declaredLength > 20000) return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  const raw = await request.text();
  if (raw.length > 20000) return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  const signature = request.headers.get("x-trustops-signature") || "";
  if (!verifyEventSignature(raw, signature, secret)) {
    return NextResponse.json({ error: "Invalid event signature." }, { status: 401 });
  }

  try {
    const body = JSON.parse(raw) as Record<string, unknown>;
    const required = ["eventId","source","rail","direction","amount","currency","status","occurredAt"];
    if (required.some((field) => body[field] === undefined || body[field] === null || body[field] === "")) {
      return NextResponse.json({ error: "Missing required event fields." }, { status: 400 });
    }
    if (typeof body.eventId !== "string" || !/^[A-Za-z0-9._:-]{1,128}$/.test(body.eventId) ||
        typeof body.source !== "string" || !/^[A-Za-z0-9._-]{1,64}$/.test(body.source) ||
        typeof body.rail !== "string" || !/^[A-Za-z0-9._-]{1,32}$/.test(body.rail) ||
        (body.direction !== "debit" && body.direction !== "credit") ||
        typeof body.amount !== "number" || !Number.isFinite(body.amount) || body.amount <= 0 ||
        typeof body.currency !== "string" || !/^[A-Z]{3,8}$/.test(body.currency) ||
        !["settled","pending","failed"].includes(String(body.status)) ||
        typeof body.occurredAt !== "string" || Number.isNaN(Date.parse(body.occurredAt)) ||
        (body.operationId !== undefined && (typeof body.operationId !== "string" || !/^[A-Za-z0-9._:-]{1,128}$/.test(body.operationId))) ||
        (body.externalRef !== undefined && (typeof body.externalRef !== "string" || !/^[A-Za-z0-9._:-]{1,128}$/.test(body.externalRef)))) {
      return NextResponse.json({ error: "Invalid event schema." }, { status: 422 });
    }

    const hash = createHash("sha256").update(raw).digest("hex");
    const record = {
      event_id: body.eventId,
      source: body.source,
      operation_id: typeof body.operationId === "string" ? body.operationId : null,
      external_ref: typeof body.externalRef === "string" ? body.externalRef : null,
      rail: body.rail,
      direction: body.direction,
      amount: body.amount,
      currency: body.currency,
      status: body.status,
      occurred_at: new Date(body.occurredAt).toISOString(),
      raw_hash: hash,
      metadata: {},
    };
    const response = await fetch(url.replace(/\/$/, "") + "/rest/v1/financial_events", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        Prefer: "resolution=ignore-duplicates,return=representation",
      },
      body: JSON.stringify(record),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return NextResponse.json({ error: "Event store rejected the record." }, { status: 502 });
    const inserted = await response.json();
    return NextResponse.json({ accepted: Array.isArray(inserted) && inserted.length > 0, duplicate: Array.isArray(inserted) && inserted.length === 0 }, { status: 202 });
  } catch {
    return NextResponse.json({ error: "Invalid event payload." }, { status: 400 });
  }
}
