// Prefixes public-folder paths (e.g. "/photos/foo.jpg") with the deploy
// basePath so images resolve correctly when the site is served under a
// subpath — as it is on GitHub Pages (/noclegi-lorenc). next/image's default
// loader does NOT apply basePath to /public assets when `unoptimized: true`,
// which is why we have to do it ourselves.
//
// NEXT_PUBLIC_BASE_PATH is baked in at build time and defaults to empty,
// so a local `npm run dev` (no env) behaves unchanged.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
