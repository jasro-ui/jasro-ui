import { files } from "./data";

export function Files() {
  return (
    <ul className="grid divide-y divide-line text-sm">
      {files.map((name) => (
        <li key={name} className="truncate py-2.5 first:pt-0">
          {name}
        </li>
      ))}
    </ul>
  );
}
