import config from "./image-config.json";
import { basePath } from "./asset";

// The site is a static export, so there is no image server. Instead,
// scripts/optimize-images.mjs writes resized WebP copies of every photo in
// public/photos to public/_img/photos at build time, and these helpers name them.
//
//   /photos/house/DJI_0391.JPG  →  /_img/photos/house/DJI_0391-1200.webp
//                               →  /_img/photos/house/DJI_0391-og.jpg (1200×630 share image)
//
// They accept paths with or without basePath and return them without it, like
// any other /public path: pass the result through asset() or absoluteUrl().

const IMAGE_WIDTHS: readonly number[] = config.widths;

function withoutBasePath(src: string): string {
  return basePath && src.startsWith(`${basePath}/`) ? src.slice(basePath.length) : src;
}

function stem(src: string): string {
  return withoutBasePath(src).replace(/\.(jpe?g|png)$/i, "");
}

export function isLocalPhoto(src: string): boolean {
  return withoutBasePath(src).startsWith("/photos/");
}

/** The generated WebP variant at least `width` pixels wide (or the largest one). */
export function imageVariant(src: string, width: number): string {
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/_img${stem(src)}-${w}.webp`;
}

/** The generated 1200×630 JPEG for link previews (WhatsApp, Facebook, Google). */
export function ogImage(src: string): { url: string; width: number; height: number } {
  return {
    url: `/_img${stem(src)}-og.jpg`,
    width: config.og.width,
    height: config.og.height,
  };
}
