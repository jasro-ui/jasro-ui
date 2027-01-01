import { Avatar } from "../../avatar";
import { Button } from "../../button";
import { Tooltip } from "../../tooltip";
import { Icon } from "./icon";
import { type Section, sections } from "./sections";

export function SectionRail({ current, onSelect }: { current: Section; onSelect: (section: Section) => void }) {
  return (
    <nav
      aria-label="Sections"
      className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-line py-3"
    >
      {sections.map((item) => (
        <Tooltip key={item.title} content={item.title} side="right">
          <Button
            variant="ghost"
            iconOnly
            aria-label={item.title}
            aria-current={item === current || undefined}
            onClick={() => onSelect(item)}
            className="text-muted hover:text-fg aria-current:bg-soft aria-current:text-fg"
          >
            <Icon path={item.icon} />
          </Button>
        </Tooltip>
      ))}
      <Avatar name="Aziza Karimova" className="mt-auto" />
    </nav>
  );
}
