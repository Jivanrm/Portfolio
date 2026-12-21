/** Prefix a root-relative public URL when the site is built for GitHub Pages. */
export function publicPath(path: string) {
  if (!path.startsWith("/")) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!base || path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
