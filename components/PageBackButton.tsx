"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "@/context/LanguageContext";

const hiddenRoutes = new Set(["/", "/dashboard", "/checkout"]);

export default function PageBackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useT();

  if (hiddenRoutes.has(pathname)) return null;

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="fixed left-4 top-4 z-[85] flex h-10 w-10 items-center justify-center rounded-full border border-honeyBrown/25 bg-white/95 text-primary shadow-soft backdrop-blur transition hover:-translate-x-0.5 hover:bg-primaryLight hover:text-honeyBrown"
      aria-label={t("Go back")}
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
}
