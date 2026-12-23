import type { NextConfig } from "next";
import imageConfig from "./src/lib/image-config.json";

// Static export for GitHub Pages hosting.
// NEXT_PUBLIC_BASE_PATH is set by the deploy workflow to the repo name
// (e.g. "/noclegi-lorenc") for project-page URLs. Leave empty for
// user/org pages or a custom domain. Shared with lib/asset.ts so
// hardcoded /public paths pick up the same prefix.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// next/image builds srcsets from imageSizes + deviceSizes; split so that together
// they are exactly the widths scripts/optimize-images.mjs generates.
const [smallest, ...deviceSizes] = imageConfig.widths;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    // No image server in a static export: the loader points at the WebP
    // variants scripts/optimize-images.mjs writes before the build.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes,
    imageSizes: [smallest],
  },
};

export default nextConfig;
