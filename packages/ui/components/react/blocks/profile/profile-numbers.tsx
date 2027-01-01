export function ProfileNumbers({ numbers }: { numbers: { title: string; value: string }[] }) {
  if (numbers.length === 0) return null;

  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {numbers.map(({ title, value }) => (
        <div key={title} className="flex flex-col-reverse">
          <dt className="text-sm text-muted">{title}</dt>
          <dd className="text-lg/7 font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
