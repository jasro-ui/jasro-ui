import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from "@jasro/sidebar.tsx";
import { HouseIcon, InboxIcon, UsersIcon } from "lucide-react";

const orders = [
  { name: "Aziza Karimova", items: "Desk lamp, 2 mugs", total: "$84" },
  { name: "Tom Becker", items: "Wool blanket", total: "$120" },
  { name: "Mina Park", items: "Oak shelf", total: "$96" },
  { name: "Leo Martin", items: "3 candles", total: "$42" },
];

export default function SidebarPhone() {
  return (
    <SidebarLayout contained className="h-80 min-h-0">
      {/* On a narrow screen it hides by itself, the class is only for this preview */}
      <Sidebar label="Shop" className="@lg/sidebar:hidden">
        <SidebarContent>
          <SidebarGroup title="Shop">
            <SidebarItem href="#home" icon={<HouseIcon />}>
              Home
            </SidebarItem>
            <SidebarItem href="#orders" icon={<InboxIcon />} badge={12} current>
              Orders
            </SidebarItem>
            <SidebarItem href="#customers" icon={<UsersIcon />}>
              Customers
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main className="min-w-0 flex-1">
        <header className="flex items-center gap-2 border-b border-line p-3">
          <SidebarTrigger />
          <h2 className="text-sm font-medium">Orders</h2>
          <span className="ml-auto pr-2 text-xs text-muted">12 new</span>
        </header>
        <ul className="divide-y divide-line px-5">
          {orders.map((order) => (
            <li key={order.name} className="flex items-center gap-4 py-3 text-sm">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{order.name}</p>
                <p className="truncate text-xs text-muted">{order.items}</p>
              </div>
              <span className="tabular-nums">{order.total}</span>
            </li>
          ))}
        </ul>
      </main>
    </SidebarLayout>
  );
}
