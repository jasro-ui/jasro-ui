import { SidebarContent, SidebarGroup, SidebarItem, SidebarMenu } from "../../sidebar";
import { Icon } from "./icon";
import { groups, type LinkTo, parentOf } from "./pages";

/** The pages in groups. */
export function PageMenu({ page, linkTo }: { page: string; linkTo: LinkTo }) {
  const parent = parentOf(page);

  return (
    <SidebarContent aria-label="Pages">
      {groups.map(({ title, pages }) => (
        <SidebarGroup key={title} title={title}>
          {pages.map((item) =>
            item.pages ? (
              <SidebarMenu
                key={item.title}
                title={item.title}
                icon={<Icon path={item.icon!} />}
                defaultOpen={item === parent}
              >
                {item.pages.map((inner) => (
                  <SidebarItem key={inner.title} current={inner.title === page} {...linkTo(inner)}>
                    {inner.title}
                  </SidebarItem>
                ))}
              </SidebarMenu>
            ) : (
              <SidebarItem
                key={item.title}
                icon={<Icon path={item.icon!} />}
                badge={item.badge}
                current={item.title === page}
                {...linkTo(item)}
              >
                {item.title}
              </SidebarItem>
            ),
          )}
        </SidebarGroup>
      ))}
    </SidebarContent>
  );
}
