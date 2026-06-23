module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_VERCEL_URL || "https://covenant.ai",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
  exclude: [
    "/icon.png",
    "/opengraph-image.png",
    "/manifest.webmanifest",
    "/team/comms",
    "/team/comms/*",
  ],
  changefreq: "weekly",
  transform: async (config, path) => {
    // Default values
    let priority = 0.7;
    let changefreq = "monthly";

    if (path === "/") {
      priority = 1.0;
      changefreq = "weekly";
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
