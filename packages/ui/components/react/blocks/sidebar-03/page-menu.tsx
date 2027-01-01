import { SidebarContent, SidebarGroup, SidebarItem } from "../../sidebar";
import { Icon } from "./icon";
import { pages } from "./pages";

export function PageMenu({ page, onSelect }: { page: string; onSelect: (page: string) => void }) {
  return (
    <SidebarContent aria-label="Pages">
      <SidebarGroup>
        {pages.map(({ title, href, icon, badge }) => (
          <SidebarItem
            key={title}
            href={href}
            icon={<Icon path={icon} />}
            badge={badge}
            current={title === page}
            onClick={() => onSelect(title)}
          >
            {title}
          </SidebarItem>
        ))}
      </SidebarGroup>
    </SidebarContent>
  );
}
