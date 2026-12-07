import { NextResponse } from "next/server";
import { demoEvents } from "@/lib/operations-fixtures";
import { reconcileEvents } from "@/lib/reconciliation";
import { isGoogleAuthConfigured, readSession, SESSION_COOKIE } from "@/lib/session";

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

export async function GET(request: Request) {
  const hasStore = Boolean(process.env.SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY));
  if (hasStore) {
    if (!isGoogleAuthConfigured()) return NextResponse.json({ error: "Private event store requires Google OAuth." }, { status: 503 });
    const cookie = request.headers.get("cookie") || "";
    const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("belo_trustops_session="))?.split("=").slice(1).join("=");
    const user = await readSession(token ? decodeURIComponent(token) : undefined);
    if (!user) return NextResponse.json({ error: "Google sign-in required." }, { status: 401 });
    const admins = (process.env.TRUSTOPS_ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
    if (!admins.length) return NextResponse.json({ error: "Configure TRUSTOPS_ADMIN_EMAILS before exposing private operational data." }, { status: 503 });
    if (!admins.includes(user.email.toLowerCase())) return NextResponse.json({ error: "Not authorized to view private operational data." }, { status: 403 });
  }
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
