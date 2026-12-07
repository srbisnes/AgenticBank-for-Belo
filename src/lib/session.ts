import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "belo_trustops_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

export function isGoogleAuthConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    secretKey()
  );
}

export async function createSessionToken(user: {
  sub: string;
  email: string;
  name: string;
  picture?: string;
}) {
  const key = secretKey();
  if (!key) throw new Error("AUTH_SECRET must contain at least 32 characters");
  return new SignJWT({
    email: user.email,
    name: user.name,
    picture: user.picture,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(user.sub)
    .setIssuedAt()
    .setExpirationTime(SESSION_TTL_SECONDS)
    .sign(key);
}

export async function readSession(token?: string) {
  const key = secretKey();
  if (!key || !token) return null;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string"
    ) return null;
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: typeof payload.picture === "string" ? payload.picture : undefined,
    };
  } catch {
    return null;
  }
}

export const sessionTtlSeconds = SESSION_TTL_SECONDS;
