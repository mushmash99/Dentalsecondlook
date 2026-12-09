import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/sample", destination: "/", statusCode: 301 },
      { source: "/sample/", destination: "/", statusCode: 301 },
    ];
  },
  // Cache Components are not fully supported on the Cloudflare adapter yet,
  // and they make prerendered pages fail in the Workers runtime.
  // Serve the radiograph and other local images as static files.
  // Cloudflare Workers does not need the separate Images product for that.
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
