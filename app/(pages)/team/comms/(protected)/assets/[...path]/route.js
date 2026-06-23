import path from "node:path";

import { NextResponse } from "next/server";

import {
  fetchDashboardFile,
  getSafeDashboardPath,
} from "@/lib/dashboardSource";
import { getTeamSession } from "@/lib/teamAuth";

export const dynamic = "force-dynamic";

const CONTENT_TYPES = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function getContentType(filePath) {
  return (
    CONTENT_TYPES[path.extname(filePath).toLowerCase()] ||
    "application/octet-stream"
  );
}

export async function GET(_request, { params }) {
  const session = await getTeamSession();

  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const resolvedParams = await params;
  const requestedPath = getSafeDashboardPath(resolvedParams.path);

  if (!requestedPath) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const response = await fetchDashboardFile(requestedPath);
    const file = await response.arrayBuffer();

    return new NextResponse(file, {
      headers: {
        "content-type": getContentType(requestedPath),
        "cache-control": "private, no-store",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
