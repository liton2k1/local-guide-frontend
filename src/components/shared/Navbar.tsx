"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Command } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import UserMenu from "../nav-user";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/service", label: "Service" },
  { href: "/price", label: "Price" },
  { href: "/explore-tour", label: "Explore Tour" },
  { href: "/register", label: "Register" },
  { href: "/login", label: "Login" },
];

const Navbar = () => {
  const { data: profileData } = useGetMeQuery(null);
  const user = profileData?.data;
  // console.log("User data ==>", user);

  return (
    <header className="bg-white dark:bg-gray-900 border-b sticky top-0 z-50">
      <div className="container mx-auto px-5 flex h-16 items-center justify-between gap-4">
        {/* LEFT SIDE (mobile icon + logo) */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-2">
            <Command className="lg:w-10 w-5 lg:h-10 h-5 text-primary" />
            <span className="md:text-xl font-bold text-primary">
              Local Guide
            </span>
          </div>
        </div>

        {/* Middle (navigation links) */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Icon (always left) */}
          <Popover>
            <PopoverTrigger asChild>
              <Button className="md:hidden group" variant="ghost" size="icon">
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-40 p-2">
              <NavigationMenu className="max-w-none">
                <NavigationMenuList className="flex flex-col gap-1">
                  {navigationLinks.map((link) => (
                    <NavigationMenuItem
                      key={`${link.href}-${link.label}-mobile`}
                    >
                      <NavigationMenuLink
                        href={link.href}
                        className="py-1.5 block"
                      >
                        {link.label}
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>

          {/* Logo */}
          <div className="lg:hidden block">
            <div className="flex items-center gap-2">
              <Command className="lg:w-10 w-5 lg:h-10 h-5 text-primary" />
              <span className="md:text-xl font-bold text-primary">
                Healthcare
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:block">
            <NavigationMenuList className="flex gap-2">
              {navigationLinks.map((link) => (
                <NavigationMenuItem key={`${link.href}-${link.label}-desktop`}>
                  <NavigationMenuLink
                    href={link.href}
                    className="py-1.5 font-medium hover:text-primary"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          <UserMenu user={user} />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
