"use client";

import { X } from "lucide-react";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: TKey;
}

export default function BottomSheet({ open, onClose, children, title }: BottomSheetProps) {
  const { t } = useT();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 lg:items-center lg:p-6">
      <button
        type="button"
        aria-label={t("Close")}
        onClick={onClose}
        className="absolute inset-0 cursor-pointer hover:bg-black/5"
      />
      <section className="relative max-h-[88vh] w-full max-w-[430px] overflow-y-auto rounded-t-[24px] bg-background p-5 shadow-soft lg:max-w-[680px] lg:rounded-[24px] lg:shadow-[0_20px_70px_rgba(15,23,42,0.18)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border lg:hidden" />
        <div className="flex items-center justify-between gap-3">
          {title ? <h2 className="text-lg font-bold">{t(title)}</h2> : <span />}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close sheet")}
            className="cursor-pointer rounded-full p-2 hover:bg-primaryLight hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
