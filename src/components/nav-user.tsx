"use client";

import { LogOutIcon, LayoutDashboard, User, Mail } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import Image from "next/image";
import profile from "../../public/images/profile.png";
import { authApi } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

interface UserMenuProps {
  user?: {
    name?: string;
    email?: string;
    profilePic?: string;
    role?: "ADMIN" | "GUIDE" | "TOURIST";
  };
}

export default function UserMenu({ user }: UserMenuProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logout] = authApi.useLogoutMutation();

  const handleLogout = async () => {
    await logout(undefined).unwrap();
    dispatch(authApi.util.resetApiState());
    toast.success("Logout successful");
    router.push("/login");
  };

  const handleDashboard = () => {
    if (!user?.role) return;

    switch (user.role) {
      case "ADMIN":
        router.push("/dashboard/admin");
        break;
      case "GUIDE":
        router.push("/dashboard/guide");
        break;
      case "TOURIST":
        router.push("/dashboard/tourist");
        break;
      default:
        break;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar>
          <AvatarImage src={user?.profilePic || "/default-avatar.png"} />
          <AvatarFallback>
            <Image src={profile} alt="profile" />
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="max-w-64" align="end">
        {user ? (
          <>
            {/* USER INFO */}
            <DropdownMenuLabel className="flex items-center gap-2">
              <User size={16} className="opacity-60" />
              <span className="font-medium">{user.name || "Unnamed User"}</span>
            </DropdownMenuLabel>

            <DropdownMenuLabel className="flex items-center gap-2">
              <Mail size={16} className="opacity-60" />
              <span className="text-sm text-muted-foreground">
                {user.email || "No email"}
              </span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            {/* DASHBOARD */}
            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleDashboard}
            >
              <LayoutDashboard size={16} className="opacity-60" />
              <span>Dashboard</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            {/* LOGOUT */}
            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleLogout}
            >
              <LogOutIcon size={16} className="opacity-60" />
              <span>Logout</span>
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => router.push("/login")}
          >
            <User size={16} className="opacity-60" />
            <span>Login</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
