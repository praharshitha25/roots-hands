"use client";

import { useState } from "react";
import { ArrowUpRight, WalletCards } from "lucide-react";
import AppShell from "@/components/AppShell";
import ToastNotification from "@/components/ToastNotification";
import { earningsPoints, payouts } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";

export default function EarningsPage() {
  const [toast, setToast] = useState("");
  const { t, num, rupees, dateText } = useT();

  return (
    <AppShell role="artisan">
      <header className="border-b border-border p-4">
        <h1 className="text-xl font-bold">{t("Earnings & Payouts")}</h1>
      </header>
      <section className="p-4">
        <article className="rounded-md border border-brand-border bg-white p-5 text-text-primary">
          <p className="text-sm text-text-muted">{t("This Month")}</p>
          <p className="mt-2 text-3xl font-bold">{rupees(48600)}</p>
          <p className="mt-2 flex items-center text-sm"><ArrowUpRight className="h-4 w-4" />{t("{percent}% vs last month", { percent: 18 })}</p>
        </article>
        <div className="mt-6 rounded-md border border-brand-border bg-white p-4">
          <h2 className="font-bold">{t("Weekly earnings")}</h2>
          <div className="mt-5 flex h-44 items-end justify-between gap-2">
            {earningsPoints.map((point) => (
              <div key={point.label} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="mb-1 text-[9px] text-textSecondary">{"\u20B9"}{num(point.amount, { notation: "compact" })}</span>
                <div className="w-full rounded-t bg-primary transition hover:bg-honeyBrown" style={{ height: `${point.height}%` }} />
                <span className="mt-2 text-[9px] text-textSecondary">{dateText(point.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border p-4">
        <h2 className="font-bold">{t("Payouts")}</h2>
        <div className="mt-2">
          {payouts.map((payout) => (
            <article key={payout.id} className="flex items-center gap-3 border-b border-border py-3">
              <div className="rounded-md bg-brand-terracotta p-2 text-white"><WalletCards className="h-5 w-5" /></div>
              <div className="flex-1">
                <p className="font-bold">{rupees(payout.amount)}</p>
                <p className="text-xs text-textSecondary">{payout.id} {"\u2022"} {dateText(payout.date)}</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-[10px] font-bold bg-brand-terracotta text-white`}>{t(payout.status)}</span>
            </article>
          ))}
        </div>
        <button type="button" onClick={() => setToast("Withdrawal request started")} className="mt-5 w-full cursor-pointer rounded-md bg-brand-brown py-3 font-semibold text-white hover:bg-brand-brown-dark">{t("Withdraw Earnings")}</button>
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}