import { ScrollArea } from "@jasro/scroll-area.tsx";

const versions = Array.from({ length: 30 }, (_, index) => `Version 1.${30 - index}`);

export default function ScrollAreaDemo() {
  return (
    <ScrollArea aria-label="Versions" className="h-60 w-full max-w-60 rounded-lg border">
      <ul className="divide-y px-4 text-sm">
        {versions.map((version) => (
          <li key={version} className="py-2">
            {version}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
