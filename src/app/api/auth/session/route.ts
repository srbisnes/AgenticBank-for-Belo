import { NextRequest, NextResponse } from "next/server";
import { isGoogleAuthConfigured, readSession, SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const user = await readSession(request.cookies.get(SESSION_COOKIE)?.value);
  return NextResponse.json({
    authenticated: Boolean(user),
    authConfigured: isGoogleAuthConfigured(),
    demoMode: process.env.DEMO_MODE === "true",
    user,
  }, { headers: { "Cache-Control": "no-store" } });
}
