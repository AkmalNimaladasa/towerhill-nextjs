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
  // Hosted-preview builds only (see scripts/build-preview.sh); production builds ignore these.
  ...(process.env.PREVIEW_BASE_PATH ? { basePath: process.env.PREVIEW_BASE_PATH, assetPrefix: `${process.env.PREVIEW_BASE_PATH}/assets` } : {}),
};

export default nextConfig;
