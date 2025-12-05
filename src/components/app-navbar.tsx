"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import profile from "../../public/images/profile.png";
import Image from "next/image";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import { ModeToggle } from "./shared/ModeToggle";

const AppNavbar = () => {
  const { data: userProfile } = useGetMeQuery(null);
  const user = userProfile?.data;
  // console.log(user);

  return (
    <header className="bg-sidebar text-sidebar-foreground flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b border-sidebar-border dark:bg-sidebar-dark dark:border-sidebar-border-dark sticky top-0 z-50">
      <div className="flex w-full items-center justify-between gap-2 px-4">
        <SidebarTrigger className="-ml-1" />

        {/* User + Mode Toggle container */}
        <div className="flex items-center gap-4">
          <ModeToggle />
          <DropdownMenu>
            <div className="flex items-center gap-2 cursor-pointer">
              <Avatar className="h-8 w-8 rounded-full">
                <AvatarImage
                  src={user?.profilePic || "/default-avatar.png"}
                  alt={user?.name || "User Avatar"}
                />
                <AvatarFallback>
                  <Image src={profile} alt="profile" />
                </AvatarFallback>
              </Avatar>

              <div className="hidden md:flex flex-col text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {user?.name || "N/A"}
                </span>
                <span className="truncate text-xs">{user?.role || "N/A"}</span>
              </div>
            </div>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default AppNavbar;
