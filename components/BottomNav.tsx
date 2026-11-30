"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { artisanNavItems, navItems } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";

export type UserRole = "consumer" | "artisan";
interface BottomNavProps { role?: UserRole; }

export default function BottomNav({ role = "consumer" }: BottomNavProps) {
  const pathname = usePathname();
  const { tx } = useT();
  const items = role === "artisan" ? artisanNavItems : navItems;
  return (
    <nav className="fixed bottom-0 left-1/2 z-40 grid w-[calc(100%-1rem)] max-w-[430px] -translate-x-1/2 grid-cols-5 rounded-t-2xl border border-border/80 bg-white/95 px-2 pb-2 pt-2 shadow-[0_-12px_35px_rgba(26,22,20,0.12)] backdrop-blur md:max-w-[700px] lg:bottom-4 lg:w-auto lg:max-w-[min(92vw,860px)] lg:rounded-full lg:border-primary/10 lg:px-3 lg:py-2 lg:shadow-[0_14px_45px_rgba(168,112,62,0.18)]">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || (item.href !== "/feed" && pathname.startsWith(item.href + "/"));
        return (
          <Link key={item.href} href={item.href} className={`group flex cursor-pointer flex-col items-center gap-1 rounded-2xl px-1.5 py-1.5 text-[10px] font-semibold transition ${active ? "bg-primary text-white shadow-sm" : "text-textSecondary hover:bg-primaryLight hover:text-primary"}`}>
            <span className={`flex h-8 w-8 items-center justify-center rounded-full transition ${active ? "bg-white/20" : "bg-transparent group-hover:bg-white/70"}`}>
              <Icon className="h-5 w-5 transition" />
            </span>
            <span>{tx(item.label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
