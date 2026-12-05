import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Round 1 constraint (rulebook 5.3): this repository may contain no backend,
   * database or AI code before 11 December. `output: "export"` enforces that
   * structurally - the build emits static HTML only, and any API route, server
   * action or dynamic render would fail the build rather than ship quietly.
   */
  output: "export",
  images: { unoptimized: true },
  // Don't regenerate AGENTS.md into the submission repo on every dev run.
  agentRules: false,
  // Emit `demo/index.html` rather than `demo.html`, so the same `out/` folder
  // serves correctly on Vercel, Netlify, GitHub Pages or any static host.
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
