"use client";
import { FormEvent, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import AppShell from "@/components/AppShell";
import BottomSheet from "@/components/BottomSheet";
import WorkshopCard from "@/components/WorkshopCard";
import ToastNotification from "@/components/ToastNotification";
import { workshops, type Workshop } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";
export default function ArtisanWorkshopsPage() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [items, setItems] = useState<Workshop[]>(workshops.filter((w) => w.artisanId === "a1"));
  const create = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setItems((c) => [
      {
        id: `local-${c.length}`,
        artisanId: "a1",
        title: String(f.get("title") ?? "Workshop"),
        description: String(f.get("description") ?? ""),
        date: String(f.get("date") ?? "Upcoming"),
        time: String(f.get("time") ?? "10:00 AM"),
        duration: String(f.get("duration") ?? "2 hours"),
        price: Number(f.get("price") ?? 0),
        totalSeats: Number(f.get("seats") ?? 10),
        bookedSeats: 0,
        location: String(f.get("location") ?? "Studio"),
        image: "/images/workshops/w1-1.webp",
      },
      ...c,
    ]);
    setOpen(false);
  };
  return (
    <AppShell role="artisan">
      <header className="flex items-center justify-between border-b border-border p-4">
        <h1 className="text-xl font-bold">{t("Workshops")}</h1>
        <button
          onClick={() => setOpen(true)}
          className="flex cursor-pointer items-center gap-1 rounded-md bg-brand-brown px-3 py-2 text-xs font-semibold text-white hover:bg-brand-brown-dark"
        >
          <Plus className="h-4 w-4" />
          {t("Create Workshop")}
        </button>
      </header>
      <section className="p-4">
        <h2 className="font-bold">{t("Upcoming")}</h2>
        <div className="mt-3 space-y-3">
          {items.map((item) => (
            <WorkshopCard
              key={item.id}
              workshop={item}
              actionLabel="Edit"
              showProgress
              onAction={() => setOpen(true)}
            />
          ))}
        </div>
      </section>
      <section className="border-t border-border p-4">
        <h2 className="font-bold">{t("Past")}</h2>
        <div className="mt-3">
          <WorkshopCard
            workshop={{ ...workshops[1], date: "May 12", bookedSeats: 10 }}
            actionLabel="View Report"
            showProgress
            onAction={() => setToast("Workshop report opened")}
          />
        </div>
      </section>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Create Workshop">
        <form onSubmit={create} className="mt-4 space-y-3">
          {([
            ["title", "Title", "text"],
            ["date", "Date", "date"],
            ["time", "Time", "time"],
            ["duration", "Duration", "text"],
            ["price", "Price", "number"],
            ["seats", "Total Seats", "number"],
            ["location", "Location", "text"],
          ] as const).map(([name, label, type]) => (
            <input
              key={name}
              name={name}
              type={type}
              required
              placeholder={t(label)}
              className="w-full rounded-md border border-border p-3 outline-none hover:border-primary focus:border-primary"
            />
          ))}
          <textarea
            name="description"
            required
            placeholder={t("Description")}
            className="min-h-24 w-full rounded-md border border-border p-3 outline-none hover:border-primary focus:border-primary"
          />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown bg-white px-4 py-3 font-semibold text-brand-brown hover:bg-brand-brown hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
              {t("Back")}
            </button>
            <button
              type="submit"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-brown px-4 py-3 font-semibold text-white hover:bg-brand-brown-dark"
            >
              {t("Create")}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </BottomSheet>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}
