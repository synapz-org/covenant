import { NextResponse } from "next/server";

import { clearTeamSession } from "@/lib/teamAuth";

export async function GET(request) {
  await clearTeamSession();

  return NextResponse.redirect(new URL("/team/comms/login", request.url));
}
