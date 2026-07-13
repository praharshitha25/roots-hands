"use client";

import BottomNav, { type UserRole } from "@/components/BottomNav";

interface AppShellProps { children: React.ReactNode; role?: UserRole; hideNav?: boolean; }

export default function AppShell({ children, role = "consumer", hideNav = false }: AppShellProps) {
  return (
    <main className={`relative mx-auto min-h-screen w-full bg-background/95 shadow-soft transition-all duration-200 max-w-[430px] sm:max-w-[600px] lg:max-w-[1320px] xl:max-w-[1500px] lg:my-4 lg:overflow-hidden lg:rounded-[32px] lg:border lg:border-white/70 lg:shadow-[0_24px_80px_rgba(15,23,42,0.16)] ${hideNav ? "" : "pb-20 lg:pb-24"}`}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.08),_transparent_35%)] lg:px-6 lg:py-2">{children}</div>
      {hideNav ? null : <BottomNav role={role} />}
    </main>
  );
}
