import { NextResponse } from "next/server";

import { fetchDashboardFile } from "@/lib/dashboardSource";
import { getTeamSession } from "@/lib/teamAuth";

export const dynamic = "force-dynamic";

function rewriteAssetUrls(html) {
  return html
    .replaceAll('href="assets/', 'href="/team/comms/assets/assets/')
    .replaceAll('src="assets/', 'src="/team/comms/assets/assets/')
    .replaceAll("url('fonts/", "url('/team/comms/assets/fonts/")
    .replaceAll('url("fonts/', 'url("/team/comms/assets/fonts/')
    .replaceAll("url(fonts/", "url(/team/comms/assets/fonts/");
}

export async function GET(request) {
  const session = await getTeamSession();

  if (!session) {
    return NextResponse.redirect(new URL("/team/comms/login", request.url));
  }

  let html;

  try {
    const response = await fetchDashboardFile("index.html");
    html = await response.text();
  } catch {
    return new NextResponse("Dashboard source unavailable", { status: 502 });
  }

  return new NextResponse(rewriteAssetUrls(html), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
