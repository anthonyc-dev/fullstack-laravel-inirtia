import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users2,
  BarChart3,
  DollarSign,
  Settings,
  Bell,
  User,
  LogOut,
} from "lucide-react";

import { Link, usePage } from "@inertiajs/react";
import {
  Sidebar as SidebarPrimitive,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/Components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";

declare function route(name: string): string & { current: (name: string) => boolean };
declare function route(): { current: (name: string) => boolean };

const mainNavigation = [
  { name: "Dashboard", href: route("dashboard"), icon: LayoutDashboard },
  { name: "Products", href: route("products.index"), icon: Package },
  { name: "Orders", href: "/orders", icon: ShoppingBag },
  { name: "Customers", href: "/customers", icon: Users2 },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Payments", href: "/payments", icon: DollarSign },
];

const secondaryNavigation = [
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Settings", href: route('profile.edit'), icon: Settings },
];

interface User {
  name: string;
  email: string;
}

interface PageProps {
  auth: {
    user: User;
  };
  [key: string]: any;
}

export function Sidebar() {
  const location = usePage().url;

  const { auth } = usePage<PageProps>().props;
  const user = auth.user;

  return (
    <SidebarPrimitive collapsible="icon" className="border-r ">
      <SidebarHeader className="border-b border-white/10 bg-white">
        <div className="flex h-16 items-center gap-3 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden shrink-0 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8 transition-all duration-200">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/041/317/399/small/3d-trolley-icon-on-transparent-background-png.png"
              alt="E-commerce Logo"
              className="object-cover h-10 w-10 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8 transition-all duration-200"
            />
          </div>
          <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
            <h1 className="text-base font-bold text-black truncate">
              Shopper's Hub
            </h1>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-white">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.name}
                      className={
                        isActive
                          ? "bg-white/20 text-black hover:bg-white/25 hover:text-black"
                          : "text-black/80 hover:bg-white/10 hover:text-black"
                      }
                    >
                      <Link href={item.href}>
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
              <SidebarSeparator className="my-2 bg-black/10" />
              {secondaryNavigation.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.name}
                      className={
                        isActive
                          ? "bg-black/20 text-white hover:bg-black/25 hover:text-white"
                          : "text-black/80 hover:bg-white/10 hover:text-black"
                      }
                    >
                      <Link href={item.href}>
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className=" bg-black/10" />

      <SidebarFooter className="bg-white p-5">
        <SidebarSeparator className="bg-white/10" />
        <div>
          <div>
            <div
              className="space-y-5"
            >
              <div className="flex items-center w-full text-left">
                <Avatar className="h-8 w-8 rounded-full mr-3 shrink-0">
                  <AvatarImage
                    src="https://marszalstudio.pl/wp-content/uploads/2024/01/fajne-zdjecia-profilowe-19.webp
"
                    alt="User"
                  />
                  <AvatarFallback className="rounded-lg">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold text-black">
                    Account
                  </span>
                </div>
                {/* <Settings className="ml-auto h-5 w-5 text-white" /> */}
              </div>
              <div>
                <Link
                  href={route('logout')}
                  method="post"
                  as="button"
                  className="flex items-center text-red-500 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Log out
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </SidebarPrimitive>
  );
}