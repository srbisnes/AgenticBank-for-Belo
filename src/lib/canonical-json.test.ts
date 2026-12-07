import { describe, expect, it } from "vitest";
import { canonicalizeJson } from "./canonical-json";

describe("canonical JSON", () => {
  it("sorts object keys consistently", () => {
    expect(canonicalizeJson({ z: 1, a: { y: true, b: "x" } })).toBe('{"a":{"b":"x","y":true},"z":1}');
  });

  it("preserves array order", () => {
    expect(canonicalizeJson({ items: [3, 1, 2] })).toBe('{"items":[3,1,2]}');
  });

  it("rejects non-finite numbers and unsupported values", () => {
    expect(() => canonicalizeJson({ amount: Number.NaN })).toThrow();
    expect(() => canonicalizeJson({ missing: undefined })).toThrow();
  });
});
