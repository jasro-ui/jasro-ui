export const CONFLICT_START = "<<<<<<< yours";

/** For every line of a: the same line in b, or -1. The longest common subsequence. */
function match(a: string[], b: string[]): Int32Array {
  const result = new Int32Array(a.length).fill(-1);
  let start = 0;
  let endA = a.length;
  let endB = b.length;
  while (start < endA && start < endB && a[start] === b[start]) result[start] = start++;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) result[--endA] = --endB;

  const rows = endA - start;
  const width = endB - start + 1;
  const length = new Uint32Array((rows + 1) * width);
  const at = (i: number, j: number) => length[i * width + j] ?? 0;
  for (let i = rows - 1; i >= 0; i--) {
    for (let j = width - 2; j >= 0; j--) {
      length[i * width + j] =
        a[start + i] === b[start + j] ? at(i + 1, j + 1) + 1 : Math.max(at(i + 1, j), at(i, j + 1));
    }
  }
  for (let i = 0, j = 0; i < rows && j < width - 1; ) {
    if (a[start + i] === b[start + j]) result[start + i++] = start + j++;
    else if (at(i + 1, j) >= at(i, j + 1)) i++;
    else j++;
  }
  return result;
}

/** How much of two texts is the same, from 0 to 1. It counts words, so formatting changes nothing. */
export function similarity(a: string, b: string): number {
  const words = (text: string) => text.match(/[\w-]+/g) ?? [];
  const [left, right] = [words(a), words(b)];
  const counts = new Map<string, number>();
  for (const word of left) counts.set(word, (counts.get(word) ?? 0) + 1);
  let same = 0;
  for (const word of right) {
    const count = counts.get(word) ?? 0;
    if (count > 0) same++;
    counts.set(word, count - 1);
  }
  return (2 * same) / Math.max(1, left.length + right.length);
}

/** The number of lines two texts share, in the same order. */
export const sameLines = (a: string, b: string): number =>
  match(a.split("\n"), b.split("\n")).filter((line) => line >= 0).length;

const equal = (a: string[], b: string[]) => a.length === b.length && a.every((line, index) => line === b[index]);

/**
 * Joins two sets of changes made to the same text, like git does. Where both changed the same lines,
 * both versions stay in the text between conflict marks.
 */
export function merge(base: string, yours: string, theirs: string, label: string): { text: string; conflicts: number } {
  const [o, a, b] = [base.split("\n"), yours.split("\n"), theirs.split("\n")];
  const [toA, toB] = [match(o, a), match(o, b)];
  const out: string[] = [];
  let conflicts = 0;
  let [i, j, k] = [0, 0, 0];

  const join = (endO: number, endA: number, endB: number) => {
    const [old, ours, news] = [o.slice(i, endO), a.slice(j, endA), b.slice(k, endB)];
    if (equal(ours, old) || equal(ours, news)) out.push(...news);
    else if (equal(news, old)) out.push(...ours);
    else {
      // What both have at the edges is no conflict.
      let head = 0;
      while (head < ours.length && head < news.length && ours[head] === news[head]) head++;
      let tail = 0;
      while (tail < Math.min(ours.length, news.length) - head && ours[ours.length - 1 - tail] === news[news.length - 1 - tail]) tail++;
      out.push(
        ...ours.slice(0, head),
        CONFLICT_START,
        ...ours.slice(head, ours.length - tail),
        "=======",
        ...news.slice(head, news.length - tail),
        `>>>>>>> ${label}`,
        ...ours.slice(ours.length - tail),
      );
      conflicts++;
    }
  };

  for (let line = 0; line < o.length; line++) {
    const inA = toA[line] ?? -1;
    const inB = toB[line] ?? -1;
    if (inA < 0 || inB < 0) continue;
    join(line, inA, inB);
    out.push(o[line] ?? "");
    [i, j, k] = [line + 1, inA + 1, inB + 1];
  }
  join(o.length, a.length, b.length);
  return { text: out.join("\n"), conflicts };
}
