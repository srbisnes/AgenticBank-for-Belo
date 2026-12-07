import { NextRequest, NextResponse } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { createSessionToken, isGoogleAuthConfigured, SESSION_COOKIE, sessionTtlSeconds } from "@/lib/session";

export const runtime = "nodejs";
const googleJwks = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));

function clearOAuthCookies(response: NextResponse) {
  for (const name of ["belo_oauth_state", "belo_oauth_nonce", "belo_oauth_verifier"]) {
    response.cookies.set(name, "", { httpOnly: true, path: "/", maxAge: 0 });
  }
}

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const fail = (reason: string) => {
    const response = NextResponse.redirect(new URL("/?auth=error", origin));
    clearOAuthCookies(response);
    response.cookies.set("belo_auth_error", reason, { httpOnly: false, sameSite: "lax", path: "/", maxAge: 60 });
    return response;
  };

  if (!isGoogleAuthConfigured()) return fail("oauth_not_configured");
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get("belo_oauth_state")?.value;
  const nonce = request.cookies.get("belo_oauth_nonce")?.value;
  const verifier = request.cookies.get("belo_oauth_verifier")?.value;

  if (!code || !state || !expectedState || state !== expectedState || !nonce || !verifier) {
    return fail("invalid_oauth_state");
  }

  try {
    const redirectUri =
      process.env.GOOGLE_REDIRECT_URI ||
      new URL("/api/auth/google/callback", origin).toString();
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
        code_verifier: verifier,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    if (!tokenResponse.ok) return fail("token_exchange_failed");
    const tokens = await tokenResponse.json() as { id_token?: string };
    if (!tokens.id_token) return fail("missing_id_token");

    const { payload } = await jwtVerify(tokens.id_token, googleJwks, {
      algorithms: ["RS256"],
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      payload.email_verified !== true ||
      payload.nonce !== nonce
    ) return fail("google_identity_not_verified");

    const token = await createSessionToken({
      sub: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : payload.email,
      picture: typeof payload.picture === "string" ? payload.picture : undefined,
    });
    const response = NextResponse.redirect(new URL("/", origin));
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: request.nextUrl.protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: sessionTtlSeconds,
    });
    clearOAuthCookies(response);
    return response;
  } catch {
    return fail("oauth_callback_failed");
  }
}
