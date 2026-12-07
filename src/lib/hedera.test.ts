import { describe, expect, it } from "vitest";
import { buildEvidenceMessage } from "./hedera";

describe("Hedera evidence payload", () => {
  const hash = "a".repeat(64);

  it("publishes only a compact fingerprint and schema metadata", () => {
    const payload = JSON.parse(buildEvidenceMessage({ algorithm: "SHA-256", hash, schemaVersion: "trustops.event.v1" }));
    expect(payload.hash).toBe(hash);
    expect(payload.type).toBe("belo-trustops.evidence.v1");
    expect(JSON.stringify(payload)).not.toContain("email");
    expect(JSON.stringify(payload)).not.toContain("amount");
  });

  it("rejects malformed fingerprints", () => {
    expect(() => buildEvidenceMessage({ algorithm: "SHA-256", hash: "not-a-hash", schemaVersion: "v1" })).toThrow();
  });

  it("rejects unsafe schema identifiers that could carry arbitrary data", () => {
    expect(() => buildEvidenceMessage({ algorithm: "SHA-256", hash, schemaVersion: "user@example.com" })).toThrow();
  });

  it("keeps HCS messages below the 1024-byte network limit", () => {
    expect(new TextEncoder().encode(buildEvidenceMessage({ algorithm: "SHA-256", hash, schemaVersion: "trustops.event.v1" })).length).toBeLessThan(1024);
  });
});
