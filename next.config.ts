import type { NextConfig } from "next";
import legacyBlogRedirects from "./data/legacy-blog-redirects.json";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/about", destination: "/#experience", permanent: true },
      { source: "/archive", destination: "/projects#archive", permanent: true },
      { source: "/notes", destination: "/blogs", permanent: true },
      { source: "/notes/:slug", destination: "/blogs", permanent: true },
      // The product page before the name was corrected to LuckyPlans.
      { source: "/projects/luckyplan", destination: "/projects/luckyplans", permanent: true },
      // Chapter URLs from before the December 2026 rewrite.
      ...legacyBlogRedirects.map((redirect) => ({ ...redirect, permanent: true })),
    ];
  },
};

export default nextConfig;
