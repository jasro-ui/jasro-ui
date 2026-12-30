export type Rule = "color" | "spacing" | "accessibility" | "contrast";

export interface Edit {
  start: number;
  end: number;
  text: string;
}

export interface Problem {
  rule: Rule;
  /** Where it is in the text of the file. */
  index: number;
  message: string;
  /** Changes that solve it. Without them a person has to decide. */
  edits?: Edit[];
}

/** Takes a class out together with the space next to it. */
export function removal(source: string, start: number, text: string): Edit {
  const end = start + text.length;
  if (source[start - 1] === " ") return { start: start - 1, end, text: "" };
  return { start, end: source[end] === " " ? end + 1 : end, text: "" };
}

export function applyEdits(source: string, edits: Edit[]): string {
  let result = source;
  let limit = source.length;
  for (const { start, end, text } of [...edits].sort((a, b) => b.start - a.start)) {
    // Two problems in one place: the other one is found again on the next pass.
    if (end > limit) continue;
    result = result.slice(0, start) + text + result.slice(end);
    limit = start;
  }
  return result;
}

/** Comments become spaces, so that code inside them is not checked and all positions stay the same. */
export function hideComments(source: string): string {
  return source.replace(/\/\*[^]*?\*\/|<!--[^]*?-->|^[ \t]*\/\/.*$/gm, (text) => text.replace(/[^\n]/g, " "));
}

/** Lines with "jasro-ignore" and the ones right after them are left alone. */
export function ignored(source: string): (index: number) => boolean {
  if (source.includes("jasro-ignore-file")) return () => true;
  const lines = source.split("\n");
  return (index) => {
    const line = source.slice(0, index).split("\n").length - 1;
    return [lines[line], lines[line - 1]].some((text) => text?.includes("jasro-ignore"));
  };
}
