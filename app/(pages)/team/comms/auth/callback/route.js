import { NextResponse } from "next/server";

import {
  getRequestOrigin,
  isAllowedTeamUser,
  setTeamSession,
  verifyOAuthState,
} from "@/lib/teamAuth";

async function exchangeCodeForToken({ code, origin }) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: `${origin}/team/comms/auth/callback`,
      grant_type: "authorization_code",
    }),
  });

  if (!response.ok) {
    throw new Error("Google token exchange failed");
  }

  return response.json();
}

async function getGoogleUser(accessToken) {
  const response = await fetch(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Google userinfo fetch failed");
  }

  return response.json();
}

export async function GET(request) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const error = request.nextUrl.searchParams.get("error");

  if (error || !code || !state) {
    return NextResponse.redirect(new URL("/team/comms/login", request.url));
  }

  const statePayload = await verifyOAuthState(state);

  if (!statePayload) {
    return NextResponse.redirect(new URL("/team/comms/login", request.url));
  }

  try {
    const origin = await getRequestOrigin(request);
    const token = await exchangeCodeForToken({ code, origin });
    const user = await getGoogleUser(token.access_token);

    if (!isAllowedTeamUser(user)) {
      return NextResponse.redirect(
        new URL("/team/comms/login?error=unauthorized", request.url),
      );
    }

    await setTeamSession(user);

    return NextResponse.redirect(new URL(statePayload.returnTo, request.url));
  } catch {
    return NextResponse.redirect(
      new URL("/team/comms/login?error=auth_failed", request.url),
    );
  }
}
