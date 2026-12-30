import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from "@jasro/sidebar.tsx";
import { ChartColumnIcon, HouseIcon, InboxIcon, UsersIcon } from "lucide-react";

export default function SidebarStill() {
  return (
    <SidebarLayout animated={false} className="h-80 min-h-0 overflow-hidden">
      <Sidebar label="Shop">
        <SidebarContent>
          <SidebarGroup title="Shop">
            <SidebarItem href="#home" icon={<HouseIcon />} current>
              Home
            </SidebarItem>
            <SidebarItem href="#orders" icon={<InboxIcon />} badge={12}>
              Orders
            </SidebarItem>
            <SidebarItem href="#customers" icon={<UsersIcon />}>
              Customers
            </SidebarItem>
            <SidebarItem href="#reports" icon={<ChartColumnIcon />}>
              Reports
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <SidebarTrigger className="self-start" />
        <div className="flex-1 rounded-(--jasro-radius) bg-faint" />
      </main>
    </SidebarLayout>
  );
}
