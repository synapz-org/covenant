const DEFAULT_REPO = "one-covenant/covenant-communications";
const DEFAULT_REF = "master";
const DEFAULT_ROOT = "content/comms-dashboard-site";

function getDashboardSourceConfig() {
  return {
    repo: process.env.COMMS_DASHBOARD_REPO || DEFAULT_REPO,
    ref: process.env.COMMS_DASHBOARD_REF || DEFAULT_REF,
    root: process.env.COMMS_DASHBOARD_ROOT || DEFAULT_ROOT,
    token: process.env.COMMS_DASHBOARD_GITHUB_TOKEN,
  };
}

function encodeGitHubPath(filePath) {
  return filePath
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export function getSafeDashboardPath(segments) {
  if (!Array.isArray(segments) || segments.length === 0) {
    return null;
  }

  if (
    segments.some(
      (segment) =>
        typeof segment !== "string" ||
        segment.length === 0 ||
        segment === "." ||
        segment === ".." ||
        segment.includes("/") ||
        segment.includes("\\"),
    )
  ) {
    return null;
  }

  return segments.join("/");
}

export async function fetchDashboardFile(filePath) {
  const { repo, ref, root, token } = getDashboardSourceConfig();
  const sourcePath = [root, filePath].filter(Boolean).join("/");
  const url = `https://api.github.com/repos/${repo}/contents/${encodeGitHubPath(
    sourcePath,
  )}?ref=${encodeURIComponent(ref)}`;
  const headers = {
    accept: "application/vnd.github.raw",
    "user-agent": "covenant-comms-dashboard",
  };

  if (token) {
    headers.authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Dashboard source fetch failed: ${response.status}`);
  }

  return response;
}
