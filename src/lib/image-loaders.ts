import type { ImageLoaderProps } from "next/image";

const UNSPLASH = "https://images.unsplash.com/";

export function isUnsplash(src: string) {
  return src.startsWith(UNSPLASH);
}

/**
 * Let Unsplash's own CDN resize and pick WebP/AVIF, instead of proxying the
 * (large) original through the Next.js image optimizer.
 */
export function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}

/** Props to spread onto <Image> for a cover that may be local, SVG, or Unsplash. */
export function coverImageProps(src: string) {
  if (isUnsplash(src)) return { loader: unsplashLoader };
  return { unoptimized: src.endsWith(".svg") };
}
