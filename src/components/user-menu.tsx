"use client";

import { EllipsisVertical, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";
// import { useAppDispatch } from "@/redux/hooks";
import profile from "../../public/images/profile.png";
import Image from "next/image";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";
import Cookies from "js-cookie";

export function NavUser({
  user,
}: {
  user: {
    name?: string;
    email?: string;
    profilePic?: string;
  };
}) {
  const { isMobile } = useSidebar();
  const router = useRouter();
  // const dispatch = useAppDispatch();
  // const [logout] = authApi.useLogoutMutation();
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    await logout(undefined).unwrap();
    // dispatch(authApi.util.resetApiState());
    Cookies.remove("frontendAccessToken");
    Cookies.remove("frontendRefreshToken");
    toast.success("Logout successful");
    router.push("/login");
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-full">
                <AvatarImage
                  src={user?.profilePic || "/default-avatar.png"}
                  alt={user?.name || "Avatar"}
                />
                <AvatarFallback>
                  <Image src={profile} alt="profile" />
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {user?.name || "N/A"}
                </span>
                <span className="truncate text-xs">{user?.email || "N/A"}</span>
              </div>
              <EllipsisVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-full">
                  <AvatarImage
                    src={user?.profilePic || "/default-avatar.png"}
                    alt={user?.name || "Avatar"}
                  />
                  <AvatarFallback>
                    <Image src={profile} alt="profile" />
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1">
                  <span className="truncate font-medium">
                    {user?.name || "N/A"}
                  </span>
                  <span className="truncate text-xs">
                    {user?.email || "N/A"}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={handleLogout}>
              <LogOut /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
