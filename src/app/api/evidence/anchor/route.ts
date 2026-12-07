import { NextRequest, NextResponse } from "next/server";
import { isGoogleAuthConfigured, readSession, SESSION_COOKIE } from "@/lib/session";
import { submitEvidenceToHedera } from "@/lib/hedera";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isGoogleAuthConfigured()) {
    return NextResponse.json({ error: "Google OAuth must be configured before enabling blockchain anchoring." }, { status: 503 });
  }
  const user = await readSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!user) return NextResponse.json({ error: "Google sign-in required." }, { status: 401 });

  const admins = (process.env.TRUSTOPS_ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
  if (!admins.length) {
    return NextResponse.json({ error: "Configure TRUSTOPS_ADMIN_EMAILS before enabling evidence anchoring." }, { status: 503 });
  }
  if (!admins.includes(user.email.toLowerCase())) {
    return NextResponse.json({ error: "Your account is not authorized to anchor evidence." }, { status: 403 });
  }

  try {
    const body = await request.json() as { hash?: unknown; schemaVersion?: unknown };
    if (typeof body.hash !== "string" || !/^[a-f0-9]{64}$/i.test(body.hash)) {
      return NextResponse.json({ error: "A valid SHA-256 fingerprint is required." }, { status: 400 });
    }
    const result = await submitEvidenceToHedera({
      algorithm: "SHA-256",
      hash: body.hash,
      schemaVersion: typeof body.schemaVersion === "string" ? body.schemaVersion : "trustops.event.v1",
    });
    return NextResponse.json({
      anchored: true,
      network: "testnet",
      topicId: result.topicId,
      transactionId: result.transactionId,
      status: result.status,
      explorerUrl: "https://hashscan.io/testnet/topic/" + result.topicId,
    });
  } catch {
    return NextResponse.json({ error: "Hedera anchoring failed. Check Testnet credentials, topic permissions and HBAR balance." }, { status: 502 });
  }
}
