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
    <nav className="fixed bottom-0 left-1/2 z-40 grid w-[calc(100%-1rem)] max-w-[430px] -translate-x-1/2 grid-cols-5 border-t border-border bg-background/95 px-2 pb-2 pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] backdrop-blur xl:max-w-[460px] lg:bottom-4 lg:left-1/2 lg:w-auto lg:max-w-[min(92vw,860px)] lg:-translate-x-1/2 lg:grid-cols-5 lg:rounded-full lg:border lg:border-primary/10 lg:bg-white/90 lg:px-3 lg:py-2 lg:shadow-[0_14px_45px_rgba(124,58,237,0.15)]">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || (item.href !== "/feed" && pathname.startsWith(item.href + "/"));
        return <Link key={item.href} href={item.href} className={`flex cursor-pointer flex-col items-center gap-1 rounded-md px-1 py-1.5 text-[10px] transition hover:bg-primaryLight ${active ? "bg-primaryLight text-primary" : "text-textSecondary"}`}><Icon className="h-5 w-5" /><span>{item.label}</span></Link>;
      })}
    </nav>
  );
}
