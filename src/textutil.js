/** Lowercase, drop punctuation, and join words with single hyphens. */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
}

/** Count whitespace-separated words. */
export function wordCount(text) {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

/**
 * Shorten text to at most max characters, ending with "..." when cut.
 * The result, including the ellipsis, is never longer than max. When max
 * is too small to fit the ellipsis, the text is cut without one.
 */
export function truncate(text, max) {
  if (text.length <= max) return text;
  if (max < 3) return text.slice(0, Math.max(0, max));
  return text.slice(0, max - 3) + "...";
}
