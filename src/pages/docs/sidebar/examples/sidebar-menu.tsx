import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarMenu,
  SidebarTrigger,
} from "@jasro/sidebar.tsx";
import { HouseIcon, InboxIcon, SettingsIcon } from "lucide-react";

export default function SidebarMenuExample() {
  return (
    <SidebarLayout className="h-80 min-h-0 overflow-hidden">
      <Sidebar label="Shop">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem href="#home" icon={<HouseIcon />}>
              Home
            </SidebarItem>
            <SidebarMenu title="Catalog" icon={<InboxIcon />} defaultOpen>
              <SidebarItem href="#products">Products</SidebarItem>
              <SidebarItem href="#brands" current>
                Brands
              </SidebarItem>
            </SidebarMenu>
            <SidebarMenu title="Settings" icon={<SettingsIcon />}>
              <SidebarItem href="#profile">Profile</SidebarItem>
              <SidebarItem href="#team">Team</SidebarItem>
            </SidebarMenu>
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
