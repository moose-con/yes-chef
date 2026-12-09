// Accent- and case-insensitive matching, so "saute" finds "sauté" and "creme" finds "crème".
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Same as norm, but one UTF-16 unit at a time, so indexes line up with the original text. */
export const aligned = (s: string) => s.split('').map((c) => (norm(c) || c)[0]).join('');

export const tokens = (q: string) => norm(q).split(/[^a-z0-9.%°]+/).filter(Boolean);

/** Every query token appears somewhere in the haystack. */
export const matchesAll = (haystack: string, toks: string[]) => {
  const h = norm(haystack);
  return toks.every((t) => h.includes(t));
};

/** A short excerpt around the first match, for search results. */
export function snippet(text: string, toks: string[], len = 140): string {
  const n = aligned(text);
  let at = -1;
  for (const t of toks) {
    const i = n.indexOf(t);
    if (i >= 0 && (at < 0 || i < at)) at = i;
  }
  if (at < 0) return text.length > len ? text.slice(0, len).trimEnd() + '…' : text;
  let start = Math.max(0, at - 40);
  if (start > 0) {
    const sp = text.lastIndexOf(' ', start);
    start = sp >= 0 && at - sp < 70 ? sp + 1 : start; // begin on a word boundary
  }
  let end = Math.min(text.length, start + len);
  if (end < text.length) {
    const sp = text.lastIndexOf(' ', end);
    if (sp > at) end = sp; // end on a word boundary
  }
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
}
