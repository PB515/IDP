import path from "node:path";
import type { NextConfig } from "next";

// Every IDP site repo keeps the IDP tooling (with its own package-lock.json)
// at the repo root and the app in template/, deployed on Vercel with Root
// Directory = template. Vercel sets outputFileTracingRoot to the repo root,
// and Turbopack requires turbopack.root to equal it. Pinning turbopack.root
// to this template/ dir instead breaks every next/font/google import on
// Vercel ("Module not found: @vercel/turbopack-next/internal/font/google/font")
// while local builds stay green. So both point at the repo root, one level up.
// See docs/runbooks/platform-constraints.md. `__dirname` is available because
// the config is evaluated as CommonJS.
const workspaceRoot = path.join(__dirname, "..");

const nextConfig: NextConfig = {
  turbopack: { root: workspaceRoot },
  outputFileTracingRoot: workspaceRoot,
};

export default nextConfig;
