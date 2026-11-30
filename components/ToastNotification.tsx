"use client";

import { useEffect } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useT } from "@/context/LanguageContext";

interface ToastNotificationProps {
  message: string;
  type?: "success" | "error" | "info";
  onDismiss: () => void;
  duration?: number;
}
export default function ToastNotification({
  message,
  type = "info",
  onDismiss,
  duration = 2500,
}: ToastNotificationProps) {
  // Callers pass English; exact matches in the dictionary get translated here.
  const { tx } = useT();
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [duration, onDismiss]);
  const Icon = type === "success" ? CheckCircle2 : type === "error" ? XCircle : Info;
  return (
    <div className="fixed left-1/2 top-5 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-md border border-border bg-background p-3 shadow-soft">
      <Icon
        className={`h-5 w-5 ${type === "success" ? "text-success" : type === "error" ? "text-red-500" : "text-primary"}`}
      />
      <p className="flex-1 text-sm font-semibold">{tx(message)}</p>
      <button type="button" onClick={onDismiss} className="cursor-pointer text-textSecondary hover:text-primary">
        &times;
      </button>
    </div>
  );
}
