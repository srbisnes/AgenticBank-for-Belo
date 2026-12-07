import { describe, expect, it } from "vitest";
import { createEventSignature, verifyEventSignature } from "./event-signature";

describe("signed event ingestion", () => {
  const secret = "a-high-entropy-secret-for-tests";
  const raw = JSON.stringify({ eventId: "evt-001", amount: 12.5 });

  it("accepts an HMAC-SHA256 signature for the exact raw body", () => {
    const signature = createEventSignature(raw, secret);
    expect(signature).toMatch(/^sha256=[a-f0-9]{64}$/);
    expect(verifyEventSignature(raw, signature, secret)).toBe(true);
  });

  it("rejects modified payloads and wrong secrets", () => {
    const signature = createEventSignature(raw, secret);
    expect(verifyEventSignature(raw + " ", signature, secret)).toBe(false);
    expect(verifyEventSignature(raw, signature, "different-secret")).toBe(false);
  });

  it("rejects malformed signatures", () => {
    expect(verifyEventSignature(raw, "sha256=00", secret)).toBe(false);
  });
});
