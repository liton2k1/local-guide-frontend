/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { ClipboardList, Home, Users } from "lucide-react";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import { NavUser } from "./user-menu";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: profileData } = useGetMeQuery(null);
  const role = profileData?.data?.role;

  const navItemsByRole: Record<string, any[]> = {
    ADMIN: [
      { title: "Dashboard", url: "/dashboard/admin", icon: Home },
      {
        title: "Listings",
        url: "/dashboard/admin/listings",
        icon: ClipboardList,
      },
      { title: "Bookings", url: "/dashboard/admin/bookings", icon: Users },
      {
        title: "Users",
        url: "/dashboard/admin/users",
        icon: Users,
      },
    ],
    GUIDE: [
      { title: "Dashboard", url: "/dashboard/doctor", icon: Home },
      {
        title: "Listings",
        url: "/dashboard/doctor/listings",
        icon: ClipboardList,
      },
      {
        title: "Pending",
        url: "/dashboard/doctor/pending",
        icon: ClipboardList,
      },
    ],
    TOURIST: [
      { title: "Dashboard", url: "/dashboard/patient", icon: Home },
      {
        title: "MY Trips",
        url: "/dashboard/patient/appointments",
        icon: ClipboardList,
      },
      {
        title: "Wishlist",
        url: "/dashboard/patient/prescription",
        icon: ClipboardList,
      },
    ],
  };

  const navItems = navItemsByRole[role] || [];
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        {profileData?.data && <NavUser user={profileData.data} />}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
