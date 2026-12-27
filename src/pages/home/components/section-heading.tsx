/** Заголовок раздела главной: название слева, пояснение справа. */
export function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-12">
      <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-xl text-pretty text-muted-foreground">{text}</p>
    </div>
  );
}
