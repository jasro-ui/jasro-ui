import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from "@jasro/sidebar.tsx";
import { HistoryIcon, MessageSquareIcon, PaperclipIcon } from "lucide-react";

export default function SidebarRight() {
  return (
    <SidebarLayout className="h-80 min-h-0 overflow-hidden">
      <Sidebar label="Document" side="right">
        <SidebarContent>
          <SidebarGroup title="Document">
            <SidebarItem icon={<MessageSquareIcon />} badge={4}>
              Comments
            </SidebarItem>
            <SidebarItem icon={<PaperclipIcon />}>Files</SidebarItem>
            <SidebarItem icon={<HistoryIcon />}>History</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <SidebarTrigger className="self-end" />
        <div className="flex-1 rounded-(--jasro-radius) bg-faint" />
      </main>
    </SidebarLayout>
  );
}
