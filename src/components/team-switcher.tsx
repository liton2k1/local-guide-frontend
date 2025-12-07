import { SidebarMenu, SidebarMenuButton } from "@/components/ui/sidebar";
import { Command } from "lucide-react";
import Link from "next/link";

export function TeamSwitcher() {
  return (
    <SidebarMenu className="border-b pb-[7px]">
      <SidebarMenuButton
        size="lg"
        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-transparent"
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
            <Command className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">Local Guide</span>
          </div>
        </Link>
      </SidebarMenuButton>
    </SidebarMenu>
  );
}
