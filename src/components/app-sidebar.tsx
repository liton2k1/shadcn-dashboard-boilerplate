"use client"

import * as React from "react"
import {
  ClipboardList,
  GalleryVerticalEnd,
  ShoppingCart,
  SquareTerminal,
  Package,
  PlusSquare,
  CalendarClock,
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  FolderPlus,
  Layers,
  Archive,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Admin",
    email: "admin@gamil.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Dashboard",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],

  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Order List",
      url: "/dashboard/super-admin/order-list",
      icon: ClipboardList,
    },
    {
      title: "Order Request",
      url: "#",
      icon: ShoppingCart,
    },
    {
      title: "My Listing",
      url: "#",
      icon: Layers,
    },
    {
      title: "Add Listing",
      url: "#",
      icon: PlusSquare,
    },
    {
      title: "My Packages",
      url: "#",
      icon: Package,
    },
    {
      title: "Add Package",
      url: "#",
      icon: Archive,
    },
    {
      title: "Slot Management",
      url: "#",
      icon: CalendarClock,
    },
    {
      title: "Add Management",
      url: "#",
      icon: SquareTerminal,
    },
    {
      title: "Add Category",
      url: "#",
      icon: FolderPlus,
    },
    {
      title: "Users",
      url: "#",
      icon: Users,
    },
    {
      title: "User Request",
      url: "#",
      icon: UserPlus,
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
