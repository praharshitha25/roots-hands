import type { Order } from "@/lib/mockData";
import { getOrderStatusLabel } from "@/lib/helpers";

interface StatusBadgeProps { status: Order["status"]; }

const tones: Record<Order["status"], string> = {
  ordered: "border-primary/20 bg-primaryLight text-primary",
  being_made: "border-caramel/30 bg-creamBrown text-honeyBrown",
  packed: "border-sandBrown bg-sandBrown/60 text-textPrimary",
  ready_for_pickup: "border-honeyBrown/30 bg-primaryLight text-honeyBrown",
  out_for_delivery: "border-caramel/30 bg-caramel/15 text-honeyBrown",
  delivered: "border-emerald-200 bg-emerald-100 text-success",
  completed: "border-emerald-200 bg-emerald-100 text-success",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold shadow-sm ${tones[status]}`}>{getOrderStatusLabel(status)}</span>;
}
