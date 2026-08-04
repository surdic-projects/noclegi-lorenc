import type { NextConfig } from "next";

// Static export for GitHub Pages hosting.
// GH_PAGES_BASE_PATH is set by the deploy workflow to the repo name
// (e.g. "/noclegi-lorenc") for project-page URLs. Leave empty for
// user/org pages or a custom domain.
const basePath = process.env.GH_PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
};

export default nextConfig;
