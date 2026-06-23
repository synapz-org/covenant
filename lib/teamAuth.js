import crypto from "node:crypto";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "covenant_team_session";
export const STATE_COOKIE = "covenant_team_oauth_state";

const DEFAULT_ALLOWED_DOMAINS = "covenant.ai,tplr.ai";
const SESSION_TTL_SECONDS = 12 * 60 * 60;
const STATE_TTL_SECONDS = 10 * 60;

function base64url(input) {
  return Buffer.from(input).toString("base64url");
}

function unbase64url(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function getSecret() {
  return process.env.COVENANT_AUTH_SECRET;
}

function sign(payload) {
  const secret = getSecret();

  if (!secret) {
    throw new Error("Missing COVENANT_AUTH_SECRET");
  }

  const encoded = base64url(JSON.stringify(payload));
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  return `${encoded}.${signature}`;
}

function verify(value) {
  const secret = getSecret();

  if (!secret || !value) {
    return null;
  }

  const [encoded, signature] = value.split(".");

  if (!encoded || !signature) {
    return null;
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  const payload = JSON.parse(unbase64url(encoded));

  if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return payload;
}

export async function getTeamSession() {
  const cookieStore = await cookies();
  return verify(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function requireTeamSession() {
  const session = await getTeamSession();

  if (!session) {
    redirect("/team/comms/login");
  }

  return session;
}

export async function setTeamSession(user) {
  const cookieStore = await cookies();
  const now = Math.floor(Date.now() / 1000);
  const session = sign({
    email: user.email,
    name: user.name || user.email,
    picture: user.picture || null,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  });

  cookieStore.set(SESSION_COOKIE, session, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/team/comms",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearTeamSession() {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/team/comms",
    maxAge: 0,
  });
}

export async function createOAuthState(returnTo = "/team/comms") {
  const cookieStore = await cookies();
  const nonce = crypto.randomBytes(24).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const state = sign({
    nonce,
    returnTo: sanitizeReturnTo(returnTo),
    iat: now,
    exp: now + STATE_TTL_SECONDS,
  });

  cookieStore.set(STATE_COOKIE, nonce, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/team/comms",
    maxAge: STATE_TTL_SECONDS,
  });

  return state;
}

export async function verifyOAuthState(state) {
  const cookieStore = await cookies();
  const savedNonce = cookieStore.get(STATE_COOKIE)?.value;
  const payload = verify(state);

  cookieStore.set(STATE_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/team/comms",
    maxAge: 0,
  });

  if (!payload || !savedNonce || payload.nonce !== savedNonce) {
    return null;
  }

  return payload;
}

export async function getRequestOrigin(request) {
  if (request?.nextUrl?.origin) {
    return request.nextUrl.origin;
  }

  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") || headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") || "https";

  return `${proto}://${host}`;
}

export function isAllowedTeamUser(user) {
  const email = user.email?.toLowerCase();

  if (!email || user.email_verified === false) {
    return false;
  }

  const allowedEmails = (process.env.COVENANT_ALLOWED_EMAILS || "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  const allowedDomains = (
    process.env.COVENANT_ALLOWED_DOMAINS || DEFAULT_ALLOWED_DOMAINS
  )
    .split(",")
    .map((item) => item.trim().toLowerCase().replace(/^@/, ""))
    .filter(Boolean);

  if (allowedEmails.includes(email)) {
    return true;
  }

  const domain = email.split("@")[1];

  return allowedDomains.includes(domain);
}

export function hasAccessPolicy() {
  return Boolean(
    process.env.COVENANT_ALLOWED_EMAILS ||
      process.env.COVENANT_ALLOWED_DOMAINS ||
      DEFAULT_ALLOWED_DOMAINS,
  );
}

export function sanitizeReturnTo(returnTo) {
  if (
    typeof returnTo !== "string" ||
    !returnTo.startsWith("/team/comms") ||
    returnTo.startsWith("//")
  ) {
    return "/team/comms";
  }

  return returnTo;
}
