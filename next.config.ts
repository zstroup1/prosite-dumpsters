import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep metadata in the head even on dynamically rendered quote preselection.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "prositedumpsters.com" }], destination: "https://www.prositedumpsters.com/:path*", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
