import type { NextConfig } from "next";

/**
 * Static export: the whole site builds to plain HTML/CSS/JS in /out and can be hosted
 * on any static host (Vercel, Netlify, Cloudflare Pages, cPanel). No server is needed
 * because enquiries hand off to WhatsApp.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Only for the hosted preview: some preview hosts reserve the "_next" folder name at the root.
  // Set NEXT_PUBLIC_BASE_PATH when the site lives in a sub-folder, e.g. "/towerhill-site" on GitHub Pages.
  ...(process.env.NEXT_PUBLIC_BASE_PATH ? { basePath: process.env.NEXT_PUBLIC_BASE_PATH } : {}),
  // Only for the Claude artifact preview (scripts/build-preview.sh), whose host reserves "_next" at the root.
  ...(process.env.ASSET_PREFIX ? { assetPrefix: process.env.ASSET_PREFIX } : {}),
};

export default nextConfig;
