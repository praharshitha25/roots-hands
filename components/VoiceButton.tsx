"use client";

import { Mic } from "lucide-react";
interface VoiceButtonProps { active?: boolean; onClick: () => void; label?: string; compact?: boolean; }
export default function VoiceButton({ active = false, onClick, label = "Voice Command", compact = false }: VoiceButtonProps) {
  return <button type="button" onClick={onClick} aria-label={label} className={`flex cursor-pointer items-center justify-center gap-2 bg-primary font-semibold text-white transition hover:bg-violet-700 ${compact ? "rounded-full p-2.5" : "rounded-full px-3 py-2 text-xs"} ${active ? "animate-pulse ring-4 ring-primaryLight" : ""}`}><Mic className="h-4 w-4"/>{compact ? null : label}</button>;
}

