"use client";

import BottomNav, { type UserRole } from "@/components/BottomNav";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import VoiceNav from "@/components/VoiceNav";

interface AppShellProps { children: React.ReactNode; role?: UserRole; hideNav?: boolean; }

export default function AppShell({ children, role = "consumer", hideNav = false }: AppShellProps) {
  return (
    <main className={`relative mx-auto min-h-screen w-full max-w-[430px] bg-background/95 shadow-soft transition-all duration-200 md:my-6 md:max-w-[700px] md:overflow-hidden md:rounded-[32px] md:border md:border-white/70 md:shadow-[0_24px_80px_rgba(26,22,20,0.18)] lg:max-w-[1180px] xl:max-w-[1320px] ${hideNav ? "" : "pb-20 lg:pb-24"}`}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(192,138,82,0.1),_transparent_35%)] lg:px-6 lg:py-2">
        {/* Artisan desktop header: language switcher (mobile uses the one on the profile page). */}
        {role === "artisan" && !hideNav ? (
          <div className="hidden justify-end pt-2 lg:flex">
            <LanguageSwitcher />
          </div>
        ) : null}
        {children}
      </div>
      {hideNav ? null : <BottomNav role={role} />}
      {/* Voice navigation: artisans only. */}
      {role === "artisan" && !hideNav ? <VoiceNav /> : null}
    </main>
  );
}

