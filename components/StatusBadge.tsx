import type { Order } from "@/lib/mockData";
import { getOrderStatusLabel } from "@/lib/helpers";
interface StatusBadgeProps { status: Order["status"]; }
const tones: Record<Order["status"], string> = { ordered: "bg-primaryLight text-primary", being_made: "bg-blue-100 text-blue-700", packed: "bg-yellow-100 text-yellow-700", out_for_delivery: "bg-orange-100 text-orange-700", delivered: "bg-emerald-100 text-success" };
export default function StatusBadge({ status }: StatusBadgeProps) { return <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${tones[status]}`}>{getOrderStatusLabel(status)}</span>; }

