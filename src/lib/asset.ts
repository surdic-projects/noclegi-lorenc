// Prefixes public-folder paths (e.g. "/photos/foo.jpg") with the deploy
// basePath so they resolve when the site is served under a subpath, as on
// GitHub Pages project URLs (/noclegi-lorenc). Next.js adds basePath to routes
// and next/link, not to plain /public URLs, so we do it here.
//
// NEXT_PUBLIC_BASE_PATH is baked in at build time and defaults to empty,
// so a local `npm run dev` (no env) behaves unchanged.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
