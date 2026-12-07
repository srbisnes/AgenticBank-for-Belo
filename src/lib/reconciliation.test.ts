import { describe, expect, it } from "vitest";
import { demoEvents } from "./operations-fixtures";
import { normalizeReference, reconcileEvents } from "./reconciliation";

describe("reconciliation engine", () => {
  it("normalizes external references consistently", () => {
    expect(normalizeReference(" trx-70 01 ")).toBe("TRX7001");
  });

  it("matches opposite ledger entries with the same amount and currency", () => {
    const result = reconcileEvents(demoEvents);
    expect(result.matchedPairs.map((pair) => pair.reference)).toContain("TRX7001");
    expect(result.matchedPairs.map((pair) => pair.reference)).toContain("PIX8802");
  });

  it("flags amount and currency mismatches", () => {
    const result = reconcileEvents(demoEvents);
    expect(result.exceptions.some((item) => item.type === "amount_mismatch")).toBe(true);
    expect(result.exceptions.some((item) => item.type === "currency_mismatch")).toBe(true);
  });

  it("flags pending and failed events for human review", () => {
    const result = reconcileEvents(demoEvents);
    expect(result.exceptions.some((item) => item.type === "pending")).toBe(true);
    expect(result.exceptions.some((item) => item.type === "failed")).toBe(true);
  });

  it("detects duplicate event identifiers and never counts them twice", () => {
    const result = reconcileEvents(demoEvents);
    expect(result.exceptions.some((item) => item.type === "duplicate")).toBe(true);
    expect(result.uniqueEvents).toBe(result.totalEvents - 1);
  });
});
