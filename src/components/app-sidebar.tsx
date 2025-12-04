"use client";
import * as React from "react";
import {
  BookOpenCheck,
  Building2,
  CalendarRange,
  ClipboardCheck,
  FilePlus2,
  Users2,
} from "lucide-react";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";

const navMain= [
    {
      title: "Academic Semester",
      url: "#",
      icon: CalendarRange,
    },
    {
      title: "Academic Faculty",
      url: "#",
      icon: Users2,
    },
    {
      title: "Academic Department",
      url: "#",
      icon: Building2,
    },
    {
      title: "Registered Semester",
      url: "#",
      icon: ClipboardCheck,
    },
    {
      title: "Created Course",
      url: "#",
      icon: FilePlus2,
    },
    {
      title: "Offered Course",
      url: "#",
      icon: BookOpenCheck,
    },
  ]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
