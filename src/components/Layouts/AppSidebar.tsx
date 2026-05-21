"use client"

import * as React from "react"

import { NavUser } from "@/components/ui/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Home, ContactIcon, Flag, Building2Icon, Bell, BellMinus, SettingsIcon, Shield, Users, Sliders, GiftIcon, WalletCardsIcon, BadgeQuestionMark, ShoppingBasketIcon, Package, LucideShoppingBag } from "lucide-react"

import { Link, useLocation } from "react-router-dom"

import { useTranslation } from "react-i18next"

import { SidebarInset, SidebarTrigger } from '../ui/sidebar'
import { Skeleton } from "../ui/skeleton"
import useFetch from "@/hooks/useFetch"

const data = { user: { name: "omar", email: "admin@info.com", avatar: "/avatars/shadcn.jpg", }, }

interface Profile {
    full_name: string
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { t } = useTranslation()
    const { data: profile } = useFetch<Profile>("/dashboard/admin/profile")

    const location = useLocation()
    const pathname = location.pathname;

    const isActive = (url: string) => {
        if (!url) return false;
        if (url === "/") return pathname === "/";
        return pathname === url;
    };

    const sidebarSections = [
        {
            labelKey: "sidebar.dashboard",
            items: [
                { nameKey: "sidebar.home", url: "/home", icon: <Home /> },
                { nameKey: "sidebar.sliders", url: "/sliders", icon: <Sliders /> },

                { nameKey: "sidebar.faq", url: "/Faqs", icon: <BadgeQuestionMark /> },
            ],
        },
        {
            labelKey: "sidebar.products",
            items: [
                // { nameKey: "sidebar.products", url: "/products", icon: <GpuIcon /> },
                { nameKey: "sidebar.orders", url: "/orders", icon: <ShoppingBasketIcon /> },
                { nameKey: "sidebar.brands", url: "/brands", icon: <LucideShoppingBag /> },
            ],
        },
        {
            labelKey: "sidebar.earning",
            items: [
                { nameKey: "sidebar.packages", url: "/packages", icon: <Package /> },
                { nameKey: "sidebar.gifts", url: "/gifts", icon: <GiftIcon /> },
                { nameKey: "sidebar.coupons", url: "/coupons", icon: <WalletCardsIcon /> },
            ],
        },
        {
            labelKey: "sidebar.communications",
            items: [
                { nameKey: "sidebar.contacts", url: "/contacts", icon: <ContactIcon /> },
            ],
        },
        {
            labelKey: "sidebar.locations",
            items: [
                { nameKey: "sidebar.countries", url: "/countries", icon: <Flag /> },
                { nameKey: "sidebar.cities", url: "/cities", icon: <Building2Icon /> },
            ],
        },

        {
            labelKey: "sidebar.usersSection",
            items: [
                { nameKey: "sidebar.role", url: "/role", icon: <Shield /> },
                { nameKey: "sidebar.supervisors", url: "/supervisors", icon: <Users /> },
                { nameKey: "sidebar.users", url: "/Users", icon: <Users /> },
            ],
        },
        {
            labelKey: "sidebar.notifications",
            items: [
                { nameKey: "sidebar.adminNotifications", url: "/admin-notifications", icon: <Bell /> },
                { nameKey: "sidebar.notificationsUser", url: "/notifications", icon: <BellMinus /> },
            ],
        },
        {
            labelKey: "sidebar.settings",
            items: [
                { nameKey: "sidebar.settings", url: "/settings", icon: <SettingsIcon /> },
            ],
        },
    ];

    return (
        <Sidebar className="border" collapsible="icon" variant="sidebar"  {...props}>
            {/* Sidebar Header */}
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem className="flex  justify-between gap-5" >
                        <SidebarMenuButton size="lg" asChild className="flex hover:bg-sidebar-accent rounded-2xl  gap-2 group-data-[collapsible=icon]:hidden">
                            <Link to="/">
                                <div className="flex aspect-square size-8   items-center justify-center rounded-full bg-sidebar-accent text-sidebar-primary-foreground">
                                    SA
                                </div>
                                <div className="grid  text-sm leading-tight">
                                    <span className="truncate font-medium">{t("sidebar.dashboard")}</span>
                                    <div>

                                        {

                                            profile?.full_name ? <span className="truncate text-xs">{profile?.full_name}</span> : <Skeleton className="h-4 mt-1 w-10" />
                                        }
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>

                        {/* Collabsed */}
                        <div className="flex justify-center items-center">

                            <SidebarInset>
                                <SidebarTrigger size="lg" />
                            </SidebarInset>
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* Sidebar Content */}
            <SidebarContent className="scrollbar-thumb-sidebar-accent scrollbar-thin">

                {sidebarSections.map((section) => (
                    <SidebarGroup key={section.labelKey}>

                        <SidebarGroupLabel>
                            {t(section.labelKey)}
                        </SidebarGroupLabel>

                        <SidebarMenu>
                            {section.items.map((item) => (
                                <SidebarMenuItem className="py-0.5" key={item.nameKey}>
                                    <SidebarMenuButton isActive={isActive(item.url)} asChild tooltip={t(item.nameKey)}>

                                        <Link  to={item.url}>
                                            {item.icon}
                                            <span>{t(item.nameKey)}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>

                    </SidebarGroup>
                ))}
            </SidebarContent>

            {/* Sidebar Footer */}

            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
        </Sidebar>
    )
}

export default AppSidebar

