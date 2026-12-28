/** Заголовок с акцентом: часть между звёздочками яркая, остальное приглушено. */
export function AccentText({ children }: { children: string }) {
  const parts = children.split("*");
  if (parts.length === 1) return children;

  return parts.map((part, index) => (
    <span key={index} className={index % 2 === 0 ? "text-muted" : undefined}>
      {part}
    </span>
  ));
}
