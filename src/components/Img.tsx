import NextImage, { type ImageProps } from "next/image";

/**
 * next/image does not add the configured basePath to string sources, so the site
 * would lose its photos when hosted in a sub-folder (e.g. GitHub Pages project sites).
 * This wrapper prefixes NEXT_PUBLIC_BASE_PATH to local paths. With no base path it is
 * identical to next/image.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Image({ src, ...rest }: ImageProps) {
  const resolved = typeof src === "string" && src.startsWith("/") && !src.startsWith("//") ? `${BASE}${src}` : src;
  return <NextImage src={resolved} {...rest} />;
}
