import { createHmac, timingSafeEqual } from "node:crypto";

export function createEventSignature(rawBody: string, secret: string) {
  return "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
}

export function verifyEventSignature(rawBody: string, signature: string, secret: string) {
  const expected = Buffer.from(createEventSignature(rawBody, secret));
  const provided = Buffer.from(signature);
  return expected.length === provided.length && timingSafeEqual(expected, provided);
}
