"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { artisanNavItems, navItems } from "@/lib/mockData";

export type UserRole = "consumer" | "artisan";
interface BottomNavProps { role?: UserRole; }

export default function BottomNav({ role = "consumer" }: BottomNavProps) {
  const pathname = usePathname();
  const items = role === "artisan" ? artisanNavItems : navItems;
  return (
    <nav className="fixed bottom-0 left-1/2 z-40 grid w-full -translate-x-1/2 grid-cols-5 border-t border-border bg-background px-2 pb-2 pt-2 lg:bottom-auto lg:left-0 lg:top-0 lg:h-screen lg:w-56 lg:translate-x-0 lg:grid-cols-1 lg:grid-rows-5 lg:content-center lg:border-r lg:border-t-0 lg:px-5 lg:py-[28vh] xl:left-[calc(50%-720px)]">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || (item.href !== "/feed" && pathname.startsWith(item.href + "/"));
        return <Link key={item.href} href={item.href} className={`flex cursor-pointer flex-col items-center gap-1 rounded-md px-1 py-1.5 text-[10px] transition hover:bg-primaryLight lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-sm ${active ? "bg-primaryLight text-primary" : "text-textSecondary"}`}><Icon className="h-5 w-5"/><span>{item.label}</span></Link>;
      })}
    </nav>
  );
}


