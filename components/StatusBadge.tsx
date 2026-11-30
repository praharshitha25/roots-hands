"use client";

import type { Order } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";
import { getOrderStatusLabel } from "@/lib/helpers";

interface StatusBadgeProps {
  status: Order["status"];
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { tx } = useT();
  return (
    <span className="shrink-0 rounded-full border border-brand-terracotta bg-brand-terracotta px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
      {tx(getOrderStatusLabel(status))}
    </span>
  );
}
