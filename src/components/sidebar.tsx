import { Link, type LinkProps } from "@tanstack/react-router";

export interface SidebarItem {
  title: string;
  to: LinkProps["to"];
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export function Sidebar({ label, groups }: { label: string; groups: SidebarGroup[] }) {
  return (
    <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] border-r lg:block">
      <nav
        aria-label={label}
        className="flex h-full flex-col gap-8 overflow-y-auto px-6 pt-12 pb-12"
      >
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="px-2 pb-3 text-sm font-semibold">{group.title}</h2>
            <ul className="flex flex-col items-start gap-0.5">
              {group.items.map(({ title, to }) => (
                <li key={title}>
                  <Link
                    to={to}
                    className="flex h-8 items-center rounded-lg px-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
