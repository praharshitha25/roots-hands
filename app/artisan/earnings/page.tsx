"use client";

import { useState } from "react";
import { ArrowUpRight, WalletCards } from "lucide-react";
import AppShell from "@/components/AppShell";
import ToastNotification from "@/components/ToastNotification";
import { earningsPoints, payouts } from "@/lib/mockData";

export default function EarningsPage() {
  const [toast, setToast] = useState("");

  return (
    <AppShell role="artisan">
      <header className="border-b border-border p-4">
        <h1 className="text-xl font-bold">Earnings &amp; Payouts</h1>
      </header>
      <section className="p-4">
        <article className="rounded-md bg-primary p-5 text-white">
          <p className="text-sm text-creamBrown">This Month</p>
          <p className="mt-2 text-3xl font-bold">{"\u20B9"}48,600</p>
          <p className="mt-2 flex items-center text-sm"><ArrowUpRight className="h-4 w-4" />18% vs last month</p>
        </article>
        <div className="mt-6 rounded-md border border-border p-4">
          <h2 className="font-bold">Weekly earnings</h2>
          <div className="mt-5 flex h-44 items-end justify-between gap-2">
            {earningsPoints.map((point) => (
              <div key={point.label} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="mb-1 text-[9px] text-textSecondary">{"\u20B9"}{Math.round(point.amount / 1000)}K</span>
                <div className="w-full rounded-t bg-primary transition hover:bg-honeyBrown" style={{ height: `${point.height}%` }} />
                <span className="mt-2 text-[9px] text-textSecondary">{point.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border p-4">
        <h2 className="font-bold">Payouts</h2>
        <div className="mt-2">
          {payouts.map((payout) => (
            <article key={payout.id} className="flex items-center gap-3 border-b border-border py-3">
              <div className="rounded-md bg-primaryLight p-2 text-primary"><WalletCards className="h-5 w-5" /></div>
              <div className="flex-1">
                <p className="font-bold">{"\u20B9"}{payout.amount.toLocaleString("en-IN")}</p>
                <p className="text-xs text-textSecondary">{payout.id} {"\u2022"} {payout.date}</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${payout.status === "Success" ? "bg-emerald-100 text-success" : "bg-yellow-100 text-yellow-700"}`}>{payout.status}</span>
            </article>
          ))}
        </div>
        <button type="button" onClick={() => setToast("Withdrawal request started")} className="mt-5 w-full cursor-pointer rounded-md bg-primary py-3 font-semibold text-white hover:bg-honeyBrown">Withdraw Earnings</button>
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}
