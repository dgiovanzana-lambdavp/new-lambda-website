/** HTML paths that were removed permanently (410 Gone, not redirects). */
export const GONE_PAGE_PATHS = new Set<string>([
  "/blog/warrant-coverage-explained-for-govtech-ceos",
]);

export function normalizePathForGoneCheck(pathname: string): string {
  let p = pathname;
  if (p.endsWith(".md")) p = p.slice(0, -3);
  if (p.endsWith("/") && p.length > 1) p = p.slice(0, -1);
  return p || "/";
}

export function pathIsGone(pathname: string): boolean {
  return GONE_PAGE_PATHS.has(normalizePathForGoneCheck(pathname));
}