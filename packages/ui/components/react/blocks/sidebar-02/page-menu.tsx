import { SidebarContent, SidebarGroup, SidebarHeader, SidebarItem } from "../../sidebar";
import { Heading } from "../../typography";
import type { Section } from "./sections";

export interface PageMenuProps {
  section: Section;
  page: string;
  onSelect: (page: string) => void;
}

export function PageMenu({ section, page, onSelect }: PageMenuProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 py-3">
      <SidebarHeader>
        <Heading size={4} className="flex h-8 items-center px-2">
          {section.title}
        </Heading>
      </SidebarHeader>
      <SidebarContent aria-label={section.title}>
        {section.groups.map(({ title, pages }) => (
          <SidebarGroup key={title} title={title}>
            {pages.map((name) => (
              <SidebarItem
                key={name}
                href={`#${name.toLowerCase().replaceAll(" ", "-")}`}
                current={name === page}
                onClick={() => onSelect(name)}
              >
                {name}
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
      </SidebarContent>
    </div>
  );
}
