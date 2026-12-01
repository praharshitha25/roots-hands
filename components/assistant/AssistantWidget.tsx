"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { useT } from "@/context/LanguageContext";
import AssistantPanel from "./AssistantPanel";

// Not on the landing / sign-in pages, and not on /chat (which is the full-screen version).
const HIDDEN = new Set(["/", "/auth", "/login", "/signin", "/sigin", "/chat"]);

/** Artisan pages also show the voice mic just above this button; keep the open panel clear of it. */
const isArtisanPage = (path: string) => path === "/dashboard" || path.startsWith("/artisan/");

export default function AssistantWidget() {
  const pathname = usePathname();
  const { t } = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (HIDDEN.has(pathname)) return null;
  const artisan = isArtisanPage(pathname);

  return (
    <>
      {open ? (
        <div
          className={`fixed right-4 z-[90] w-[min(24rem,calc(100vw-2rem))] ${
            artisan ? "bottom-[9.25rem] h-[min(34rem,calc(100dvh-10.5rem))] lg:bottom-[10.25rem] lg:h-[min(36rem,calc(100dvh-11.5rem))]" : "bottom-[5.5rem] h-[min(34rem,calc(100dvh-7rem))]"
          }`}
        >
          <AssistantPanel variant="widget" active={open} onClose={() => setOpen(false)} />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-brand-brown text-white shadow-[0_14px_35px_rgba(168,112,62,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-brown-dark"
        aria-label={open ? t("Close AI chat") : t("Open AI chat")}
        aria-expanded={open}
        data-testid="ai-chat-toggle"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <MessageCircle className="h-6 w-6" aria-hidden />}
      </button>
    </>
  );
}
