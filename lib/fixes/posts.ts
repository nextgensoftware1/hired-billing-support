/**
 * Fix: Blog posts were not newest first (the featured post was from April).
 * Usage in app/blog/page.tsx:
 *   const { featured, rest } = newestFirst(posts);
 * Works with any post object that has a `date` (ISO string, "2026-06-08", or "June 08, 2026").
 */
export function newestFirst<T extends { date: string }>(posts: T[]) {
  const time = (d: string) => {
    const t = Date.parse(d);
    return Number.isNaN(t) ? 0 : t;
  };
  const sorted = [...posts].sort((a, b) => time(b.date) - time(a.date));
  return { featured: sorted[0], rest: sorted.slice(1), all: sorted };
}
