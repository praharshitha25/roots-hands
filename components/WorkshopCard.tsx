"use client";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import type { Workshop } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";
interface WorkshopCardProps {
  workshop: Workshop;
  actionLabel?: TKey;
  onAction?: () => void;
  showProgress?: boolean;
}
export default function WorkshopCard({
  workshop,
  actionLabel = "Book Seat",
  onAction,
  showProgress = false,
}: WorkshopCardProps) {
  const { t, dateText } = useT();
  const left = workshop.totalSeats - workshop.bookedSeats;
  const percent = Math.round((workshop.bookedSeats / workshop.totalSeats) * 100);
  return (
    <article className="overflow-hidden rounded-md border border-brand-border bg-white">
      <PlaceholderMedia label={workshop.title} ratio="wide" tone="green" src={workshop.image} />
      <div className="space-y-2 p-3">
        <div className="flex justify-between gap-2">
          <h3 className="text-sm font-bold">{workshop.title}</h3>
          <span className="shrink-0 rounded-full bg-brand-terracotta px-2 py-1 text-[10px] font-semibold text-white">
            {t("{count} left", { count: left })}
          </span>
        </div>
        <p className="text-xs text-textSecondary">
          {dateText(workshop.date)} {"\u2022"} {workshop.time}
        </p>
        {showProgress ? (
          <>
            <div className="h-2 overflow-hidden rounded-full bg-border">
              <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
            </div>
            <p className="text-xs text-textSecondary">
              {t("{booked}/{total} seats booked", { booked: workshop.bookedSeats, total: workshop.totalSeats })}
            </p>
          </>
        ) : null}
        <p className="font-bold text-primary">
          {"\u20B9"}
          {workshop.price.toLocaleString("en-IN")}
        </p>
        <button
          type="button"
          onClick={onAction}
          className="w-full cursor-pointer rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-honeyBrown"
        >
          {t(actionLabel)}
        </button>
      </div>
    </article>
  );
}
