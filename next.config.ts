import type { NextConfig } from "next";

// Static export: no server, host the `out/` folder anywhere.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // no image server in a static export
  experimental: { globalNotFound: true }, // branded 404 (app/global-not-found.tsx) → out/404.html
};

export default nextConfig;
