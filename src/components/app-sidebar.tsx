/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import {
  ClipboardList,
  Home,
  Users,
  CalendarCheck,
  Heart,
  User2,
  Lock,
} from "lucide-react";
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
      {
        title: "Bookings",
        url: "/dashboard/admin/bookings",
        icon: CalendarCheck,
      },
      {
        title: "Pending Requests",
        url: "/dashboard/admin/pending",
        icon: CalendarCheck,
      },
      { title: "Users", url: "/dashboard/admin/users", icon: Users },
      {
        title: "My Profile",
        url: "/dashboard/admin/profile",
        icon: User2,
      },
      {
        title: "Change Password",
        url: "/dashboard/change-password",
        icon: Lock,
      },
    ],
    GUIDE: [
      { title: "Dashboard", url: "/dashboard/guide", icon: Home },
      {
        title: "My Listings",
        url: "/dashboard/guide/my-listings",
        icon: ClipboardList,
      },
      {
        title: "Upcoming Bookings",
        url: "/dashboard/guide/bookings",
        icon: CalendarCheck,
      },
      {
        title: "Pending Requests",
        url: "/dashboard/guide/pending",
        icon: CalendarCheck,
      },
      {
        title: "My Profile",
        url: "/dashboard/guide/profile",
        icon: User2,
      },
      {
        title: "Change Password",
        url: "/dashboard/change-password",
        icon: Lock,
      },
    ],
    TOURIST: [
      { title: "Dashboard", url: "/dashboard/tourist", icon: Home },
      {
        title: "My Trips",
        url: "/dashboard/tourist/my-trips",
        icon: CalendarCheck,
      },
      {
        title: "Wishlist",
        url: "/dashboard/tourist/wishlist",
        icon: Heart,
      },
      {
        title: "My Profile",
        url: "/dashboard/tourist/profile",
        icon: User2,
      },
      {
        title: "Change Password",
        url: "/dashboard/change-password",
        icon: Lock,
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
