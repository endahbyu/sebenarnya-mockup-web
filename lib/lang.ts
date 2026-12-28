export type Lang = "ms" | "en";

/** The page for this language: Malay lives at "/", English under "/en". */
export const localise = (lang: Lang, path: string) => (lang === "en" && path.startsWith("/") ? `/en${path}` : path);

/** One of two texts: Malay first, then English. */
export const pick = <T,>(lang: Lang, ms: T, en: T) => (lang === "en" ? en : ms);

/** `base` with the texts in `extra` laid over it; anything not translated (images, links, ids) stays.
 *  Lists are matched by position. */
export function overlay<T>(base: T, extra: unknown): T {
  if (extra === undefined) return base;
  if (Array.isArray(base)) return base.map((item, i) => overlay(item, (extra as unknown[])[i])) as T;
  if (base && typeof base === "object") {
    const more = extra as Record<string, unknown>;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, overlay(v, more[k])])) as T;
  }
  return extra as T;
}
