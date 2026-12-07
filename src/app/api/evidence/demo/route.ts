import { NextResponse } from "next/server";
import { AuditTrail, sha256Sync } from "@/lib/audit";
import { canonicalizeJson } from "@/lib/canonical-json";

export const runtime = "nodejs";

export async function POST() {
  const timestamp = new Date().toISOString();
  const sampleEvent = {
    schema: "trustops.event.v1",
    eventId: "DEMO-" + crypto.randomUUID(),
    source: "synthetic-fixture",
    eventType: "settlement.completed",
    occurredAt: timestamp,
    amount: 1250,
    currency: "USD",
    pii: false,
  };
  const canonical = canonicalizeJson(sampleEvent);
  const proofHash = sha256Sync(canonical);
  const trail = new AuditTrail();
  trail.record("EvidenceService", "Canonical event serialized");
  trail.record("EvidenceService", "SHA-256 proof generated: " + proofHash);
  trail.record("Verifier", "Local hash-chain integrity check: " + String(trail.verify()));
  return NextResponse.json({
    event: sampleEvent,
    proof: { algorithm: "SHA-256", hash: proofHash, canonicalization: "sorted-key canonical JSON / demo schema v1" },
    audit: trail.all(),
    verified: trail.verify(),
    anchoring: "not-anchored",
    disclaimer: "Synthetic local proof. No Hedera transaction was submitted.",
  }, { headers: { "Cache-Control": "no-store" } });
}
