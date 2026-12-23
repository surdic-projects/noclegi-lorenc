import { asset } from "./asset";
import { imageVariant, isLocalPhoto } from "./images";

// next/image loader for the static export: points each srcset entry at a WebP
// variant written by scripts/optimize-images.mjs. In `next dev` the variants may
// not exist yet, so the original file is served (the width only keeps next/image's
// loader check quiet).
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!isLocalPhoto(src)) return src;
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return asset(imageVariant(src, width));
}
