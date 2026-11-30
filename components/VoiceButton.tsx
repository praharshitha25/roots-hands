"use client";

import { Mic } from "lucide-react";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

interface VoiceButtonProps { active?: boolean; onClick: () => void; label?: TKey; compact?: boolean; }

export default function VoiceButton({ active = false, onClick, label = "Voice Command", compact = false }: VoiceButtonProps) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t(label)}
      className={`group relative flex cursor-pointer items-center justify-center gap-2 overflow-hidden bg-brand-brown font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-brown-dark hover:shadow-md ${compact ? "rounded-full p-2.5" : "rounded-full px-4 py-2.5 text-xs"} ${active ? "animate-pulse ring-4 ring-primaryLight" : ""}`}
    >
      <span className="absolute inset-0 bg-white/10 opacity-0 transition group-hover:opacity-100" />
      <Mic className="relative h-4 w-4 drop-shadow-sm group-hover:animate-pulse" />
      {compact ? null : <span className="relative">{t(label)}</span>}
    </button>
  );
}