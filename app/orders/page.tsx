"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPin, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import AppShell from "@/components/AppShell";
import OrderStatusStepper from "@/components/OrderStatusStepper";
import ToastNotification from "@/components/ToastNotification";
import { orderFilters, type Order } from "@/lib/mockData";
import { formatOrderDate, getOrderStatusLabel } from "@/lib/helpers";
import { getDeliveryPartner, isDeliveryOrder, isPickupOrder } from "@/lib/logistics";
import { getFirestoreErrorMessage } from "@/lib/firebase";
import { subscribeBuyerOrders } from "@/lib/orderStore";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/context/LanguageContext";

const statusTone: Record<Order["status"], string> = {
  ordered: "bg-brand-terracotta text-white",
  being_made: "bg-brand-terracotta text-white",
  packed: "bg-brand-terracotta text-white",
  ready_for_pickup: "bg-brand-terracotta text-white",
  out_for_delivery: "bg-brand-terracotta text-white",
  delivered: "bg-brand-terracotta text-white",
  completed: "bg-brand-terracotta text-white",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState<string>("All");
  const [toast, setToast] = useState<string>("");
  const [items, setItems] = useState<Order[] | null>(null);
  const uid = useAuth().user?.uid;
  const { t } = useT();

  useEffect(() => {
    if (!uid) return;
    return subscribeBuyerOrders(uid, setItems, (error) => setToast(getFirestoreErrorMessage(error, "Could not load your orders.")));
  }, [uid]);

  const filteredOrders = useMemo(() => {
    if (!items) return [];
    if (filter === "Completed") return items.filter((order) => order.status === "delivered" || order.status === "completed");
    if (filter === "Active") return items.filter((order) => order.status !== "delivered" && order.status !== "completed");
    return items;
  }, [filter, items]);

  return (
    <AppShell>
      <header className="sticky top-0 z-30 border-b border-border bg-background px-4 py-5">
        <h1 className="text-2xl font-bold text-textPrimary">{t("My Orders")}</h1>
        <div className="mt-4 grid grid-cols-3 rounded-md bg-surface p-1">
          {orderFilters.map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} className={`cursor-pointer rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-primaryLight ${filter === item ? "bg-background text-primary shadow-sm" : "text-textSecondary"}`}>
              {t(item)}
            </button>
          ))}
        </div>
      </header>

      <section className="grid gap-4 p-4 lg:grid-cols-2 lg:gap-5 lg:p-6">
        {items && filteredOrders.length === 0 ? <p className="rounded-md border border-brand-border bg-white p-4 text-center text-sm text-textSecondary">{t("No orders yet")}</p> : null}
        {filteredOrders.map((order) => (
          <article key={order.id} className="rounded-md border border-brand-border bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="line-clamp-2 font-bold text-textPrimary">{order.productName}</h2>
                <p className="mt-1 text-sm text-textSecondary">{order.artisanName}</p>
                <p className="mt-2 text-xs text-textSecondary">{order.id} {"\u2022"} {formatOrderDate(order.createdAt)}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-bold ${statusTone[order.status]}`}>{t(getOrderStatusLabel(order.status))}</span>
            </div>

            <OrderStatusStepper status={order.status} deliveryType={order.deliveryType} />
            <LogisticsDetails order={order} />

            <button type="button" onClick={() => setToast(t("{id} details opened", { id: order.id }))} className="mt-4 w-full cursor-pointer rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primaryLight">
              {t("View Details")}
            </button>
          </article>
        ))}
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}

function LogisticsDetails({ order }: { order: Order }) {
  const { t } = useT();
  if (isPickupOrder(order)) {
    return (
      <div className="mt-4 rounded-md border border-brand-border bg-white p-3 text-sm">
        <p className="flex items-center gap-2 font-bold text-textPrimary"><ShieldCheck className="h-4 w-4 text-primary" /> {t("Click & Collect")}</p>
        <p className="mt-2 text-textSecondary"><MapPin className="mr-1 inline h-4 w-4 text-primary" /> {order.pickupAddress}</p>
        <p className="mt-1 text-xs text-textSecondary">{t("Coordinates: {value}", { value: order.pickupCoordinates ?? "" })}</p>
        {order.status === "ready_for_pickup" || order.status === "completed" ? <p className="mt-2 font-bold tracking-[0.25em] text-textPrimary">{t("PIN {pin}", { pin: order.pickupPin ?? "" })}</p> : <p className="mt-2 text-textSecondary">{t("Pickup PIN appears when the order is ready.")}</p>}
      </div>
    );
  }

  if (isDeliveryOrder(order)) {
    const packedOrLater = ["packed", "out_for_delivery", "delivered"].includes(order.status);
    return (
      <div className="mt-4 rounded-md border border-brand-border bg-white p-3 text-sm">
        <p className="flex items-center gap-2 font-bold text-textPrimary"><Truck className="h-4 w-4 text-primary" /> {t("Hyperlocal Delivery")}</p>
        <p className="mt-2 text-textSecondary">{t("Distance: {km} km", { km: order.deliveryDistanceKm?.toFixed(1) ?? "--" })} {"\u2022"} {t("Fee")}: {"\u20B9"}{order.deliveryFee ?? 0}</p>
        <p className="mt-1 text-textSecondary">{packedOrLater ? t("Partner Assigned: {name}", { name: getDeliveryPartner(order.id) }) : t("A local delivery partner will be assigned once your order is marked Packed.")}</p>
      </div>
    );
  }

  return <p className="mt-4 text-sm text-textSecondary"><PackageCheck className="mr-1 inline h-4 w-4" /> {t("Standard order flow")}</p>;
}
