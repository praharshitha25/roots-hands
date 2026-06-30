"use client";

import BottomNav, { type UserRole } from "@/components/BottomNav";

interface AppShellProps { children: React.ReactNode; role?: UserRole; hideNav?: boolean; }

export default function AppShell({ children, role = "consumer", hideNav = false }: AppShellProps) {
  return (
    <main className={`mx-auto min-h-screen w-full bg-background shadow-soft ${hideNav ? "max-w-[480px]" : "pb-20 lg:max-w-[1440px] lg:pl-56 lg:pb-0"}`}>
      <div className="min-h-screen lg:border-r lg:border-border">{children}</div>
      {hideNav ? null : <BottomNav role={role}/>} 
    </main>
  );
}


