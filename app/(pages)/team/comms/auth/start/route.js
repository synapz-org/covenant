import { NextResponse } from "next/server";

import {
  createOAuthState,
  getRequestOrigin,
  hasAccessPolicy,
} from "@/lib/teamAuth";

export async function GET(request) {
  if (
    !process.env.GOOGLE_CLIENT_ID ||
    !process.env.GOOGLE_CLIENT_SECRET ||
    !process.env.COVENANT_AUTH_SECRET ||
    !hasAccessPolicy()
  ) {
    return NextResponse.redirect(new URL("/team/comms/login", request.url));
  }

  const origin = await getRequestOrigin(request);
  const returnTo =
    request.nextUrl.searchParams.get("returnTo") || "/team/comms";
  const state = await createOAuthState(returnTo);
  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");

  authUrl.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID);
  authUrl.searchParams.set(
    "redirect_uri",
    `${origin}/team/comms/auth/callback`,
  );
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  if (process.env.GOOGLE_HOSTED_DOMAIN) {
    authUrl.searchParams.set("hd", process.env.GOOGLE_HOSTED_DOMAIN);
  }

  return NextResponse.redirect(authUrl);
}
