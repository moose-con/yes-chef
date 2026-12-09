import { aligned } from '../lib/text';

/** Wraps query matches in <mark>, accent-insensitively. */
export function Highlight({ text, toks }: { text: string; toks: string[] }) {
  if (!toks.length) return <>{text}</>;
  const n = aligned(text);
  const marks: boolean[] = Array(text.length).fill(false);
  for (const t of toks) {
    let i = n.indexOf(t);
    while (i >= 0) {
      for (let k = i; k < i + t.length; k++) marks[k] = true;
      i = n.indexOf(t, i + t.length);
    }
  }
  const out: JSX.Element[] = [];
  let i = 0;
  while (i < text.length) {
    const on = marks[i];
    let j = i;
    while (j < text.length && marks[j] === on) j++;
    out.push(on ? <mark key={i}>{text.slice(i, j)}</mark> : <span key={i}>{text.slice(i, j)}</span>);
    i = j;
  }
  return <>{out}</>;
}
