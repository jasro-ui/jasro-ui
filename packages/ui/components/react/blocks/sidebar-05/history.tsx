import { changes } from "./data";

export function History() {
  return (
    <ol className="grid gap-4 text-sm">
      {changes.map(({ name, text, time }) => (
        <li key={text}>
          <p>
            <span className="font-medium">{name}</span> {text}
          </p>
          <p className="text-xs text-muted">{time}</p>
        </li>
      ))}
    </ol>
  );
}
