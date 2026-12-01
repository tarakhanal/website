import { pbkdf2Sync, randomBytes } from "node:crypto";
import type { NextConfig } from "next";

// Static exports verify the legacy panel password in the browser. Publish only its salted verifier.
function legacyAdminVerifier() {
  if (process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim()) return "";
  const password = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || process.env.REGISTRY_ADMIN_PASSWORD || "wedding2024";
  const salt = randomBytes(16).toString("hex");
  const iterations = 600_000;
  const digest = pbkdf2Sync(password, salt, iterations, 32, "sha256").toString("hex");
  return `${iterations}:${salt}:${digest}`;
}

const nextConfig: NextConfig = {
  output: "export",
  env: { LEGACY_ADMIN_VERIFIER: legacyAdminVerifier() },
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.mzstatic.com",
      },
    ],
  },
  allowedDevOrigins: ["http://localhost:3000", "192.168.1.14", "192.168.1.6", "192.168.1.6:3000"],
};

export default nextConfig;
