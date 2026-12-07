import { NextResponse } from "next/server";
import { demoEvents } from "@/lib/operations-fixtures";
import { reconcileEvents } from "@/lib/reconciliation";

export const dynamic = "force-dynamic";

type DbEvent = {
  event_id: string;
  source: string;
  operation_id: string | null;
  external_ref: string | null;
  rail: string;
  direction: "debit" | "credit";
  amount: string | number;
  currency: string;
  status: "settled" | "pending" | "failed";
  occurred_at: string;
};

async function loadEvents() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return { events: demoEvents, mode: "synthetic" as const };

  const response = await fetch(url.replace(/\/$/, "") + "/rest/v1/financial_events?select=*&order=occurred_at.desc&limit=500", {
    headers: { apikey: key, Authorization: "Bearer " + key },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Persistent event store is unavailable");
  const rows = await response.json() as DbEvent[];
  return {
    events: rows.map((row) => ({
      eventId: row.event_id,
      source: row.source,
      operationId: row.operation_id || "",
      externalRef: row.external_ref || "",
      rail: row.rail,
      direction: row.direction,
      amount: Number(row.amount),
      currency: row.currency,
      status: row.status,
      occurredAt: row.occurred_at,
      synthetic: false,
    })),
    mode: "supabase" as const,
  };
}

export async function GET() {
  try {
    const { events, mode } = await loadEvents();
    const reconciliation = reconcileEvents(events);
    return NextResponse.json({
      events,
      reconciliation,
      source: mode,
      disclaimer: mode === "synthetic" ? "Synthetic fixtures only. No Belo data is connected." : "Private event store. Data access is server-side.",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "No se pudo consultar el event store." }, { status: 503 });
  }
}
