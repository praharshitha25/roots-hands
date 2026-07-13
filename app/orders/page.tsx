"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import OrderStatusStepper from "@/components/OrderStatusStepper";
import ToastNotification from "@/components/ToastNotification";
import { orderFilters, orders, type Order } from "@/lib/mockData";
import { getOrderStatusLabel } from "@/lib/helpers";

const statusTone: Record<Order["status"], string> = {
  ordered: "bg-primaryLight text-primary",
  being_made: "bg-blue-100 text-blue-700",
  packed: "bg-yellow-100 text-yellow-700",
  out_for_delivery: "bg-orange-100 text-orange-700",
  delivered: "bg-emerald-100 text-success",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState<string>("All");
  const [toast, setToast] = useState<string>("");
  const filteredOrders = useMemo(() => {
    if (filter === "Completed") {
      return orders.filter((order) => order.status === "delivered");
    }
    if (filter === "Active") {
      return orders.filter((order) => order.status !== "delivered");
    }
    return orders;
  }, [filter]);

  return (
    <AppShell>
      <header className="sticky top-0 z-30 border-b border-border bg-background px-4 py-5">
        <h1 className="text-2xl font-bold text-textPrimary">My Orders</h1>
        <div className="mt-4 grid grid-cols-3 rounded-md bg-surface p-1">
          {orderFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`cursor-pointer rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-primaryLight ${
                filter === item ? "bg-background text-primary shadow-sm" : "text-textSecondary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <section className="grid gap-4 p-4 lg:grid-cols-2 lg:gap-5 lg:p-6">
        {filteredOrders.map((order) => (
          <article key={order.id} className="rounded-md border border-border bg-background p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="line-clamp-2 font-bold text-textPrimary">{order.productName}</h2>
                <p className="mt-1 text-sm text-textSecondary">{order.artisanName}</p>
                <p className="mt-2 text-xs text-textSecondary">{order.id} • {order.createdAt}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-bold ${statusTone[order.status]}`}>
                {getOrderStatusLabel(order.status)}
              </span>
            </div>
            <OrderStatusStepper status={order.status} />
            <button type="button" onClick={() => setToast(`${order.id} details opened`)} className="mt-4 w-full cursor-pointer rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primaryLight">
              View Details
            </button>
          </article>
        ))}
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}
