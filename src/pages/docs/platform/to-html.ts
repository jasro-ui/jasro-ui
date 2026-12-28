/** Собирает читаемый HTML из готового примера на странице, поэтому код всегда совпадает с превью. */
export function toHtml(node: Node, depth = 0): string {
  const indent = "  ".repeat(depth);
  if (node instanceof Text) return indent + node.data.trim();
  if (!(node instanceof Element)) return "";

  const tag = node.localName;
  const attributes = [...node.attributes]
    .map(({ name, value }) =>
      value ? ` ${name}="${value.replace(/\s+/g, " ").replaceAll('"', "&quot;")}"` : ` ${name}`,
    )
    .join("");
  const open = `${indent}<${tag}${attributes}>`;

  if (tag === "input") return open;
  if (node.children.length === 0) return `${open}${node.textContent}</${tag}>`;
  const children = [...node.childNodes].map((child) => toHtml(child, depth + 1));
  return [open, ...children.filter(Boolean), `${indent}</${tag}>`].join("\n");
}
