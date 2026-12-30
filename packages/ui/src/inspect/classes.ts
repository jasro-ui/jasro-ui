const SIZE = /^text-(?:xs|sm|base|lg|xl|\dxl|\[[\d.]+(?:px|rem|em)\])(?:\/.+)?$/;
const NOT_COLOR = /^text-(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|shadow.*)$/;
const NOT_BACKGROUND =
  /^bg-(?:linear|radial|conic|gradient|none|cover|contain|center|top|bottom|left|right|repeat|no-repeat|fixed|local|scroll|clip|origin|blend|auto|size|position|\[(?:url|length|position))/;

/** What the panel can change, and which classes are about it. */
const GROUPS = {
  color: (name: string) => name.startsWith("text-") && !SIZE.test(name) && !NOT_COLOR.test(name),
  background: (name: string) => name.startsWith("bg-") && !NOT_BACKGROUND.test(name),
  size: (name: string) => SIZE.test(name),
  weight: (name: string) => /^font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/.test(name),
  paddingX: (name: string) => name.startsWith("px-"),
  paddingY: (name: string) => name.startsWith("py-"),
  gap: (name: string) => /^gap-(?![xy]-)/.test(name),
  corners: (name: string) => /^rounded(?:$|-(?![trblse]{1,2}(?:-|$)))/.test(name),
};
export type Group = keyof typeof GROUPS;
export const isGroup = (name: unknown): name is Group => typeof name === "string" && Object.hasOwn(GROUPS, name);

/** The class of every group that works right now. Of two equal ones the last is shown. */
export function currentClasses(classes: string): Partial<Record<Group, string>> {
  const names = classes.split(/\s+/).filter(Boolean);
  const found = Object.entries(GROUPS).map(([group, matches]) => [group, names.filter(matches).at(-1)]);
  return Object.fromEntries(found.filter(([, name]) => name));
}

/** Puts a class in place of the old one. Classes with variants, like hover:, stay as they are. */
export function setClass(classes: string, group: Group, next: string): string {
  const matches = GROUPS[group];
  let isPlaced = false;
  const result = classes.replace(/(\s*)(\S+)/g, (all: string, space: string, name: string) => {
    if (!matches(name)) return all;
    if (isPlaced || !next) return "";
    isPlaced = true;
    return space + next;
  });
  const text = next && !isPlaced ? `${result.trimEnd()} ${next}` : result;
  return text.trim();
}
