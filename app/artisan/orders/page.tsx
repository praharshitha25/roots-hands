"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, KeyRound, MapPin, Truck } from "lucide-react";
import AppShell from "@/components/AppShell";
import OrderStatusStepper from "@/components/OrderStatusStepper";
import ToastNotification from "@/components/ToastNotification";
import StatusBadge from "@/components/StatusBadge";
import VoiceButton from "@/components/VoiceButton";
import { openVoiceNav } from "@/components/VoiceNav";
import { artisanOrderFilters, type Order } from "@/lib/mockData";
import { formatOrderDate, getOrderStatusLabel } from "@/lib/helpers";
import { getFirestoreErrorMessage } from "@/lib/firebase";
import { getAdvanceLabel, getDeliveryPartner, getNextOrderStatus, isPickupOrder } from "@/lib/logistics";
import { subscribeArtisanOrders, updateOrderStatus } from "@/lib/orderStore";
import { useAuth } from "@/context/AuthContext";
import { demoOrders, hasDemoData, isDemoOrder } from "@/lib/demo";
import { useT } from "@/context/LanguageContext";

export default function ArtisanOrdersPage() {
  const [filter, setFilter] = useState("All Orders");
  const [items, setItems] = useState<Order[] | null>(null);
  const [toast, setToast] = useState("");
  const [pinValues, setPinValues] = useState<Record<string, string>>({});

  const { myArtisanId, user } = useAuth();
  const showDemo = hasDemoData(user);
  const [demoItems, setDemoItems] = useState<Order[]>(demoOrders);
  const { t, tx, lang, rupees } = useT();

  useEffect(() => {
    if (!myArtisanId) return;
    return subscribeArtisanOrders(myArtisanId, setItems, (error) => setToast(getFirestoreErrorMessage(error, "Could not load orders.")));
  }, [myArtisanId]);

  // Existing artisans also see the demo orders; Firestore results stay first.
  const allOrders = useMemo(() => (items && showDemo ? [...items, ...demoItems] : items), [items, showDemo, demoItems]);
  const setDemoStatus = (orderId: string, status: Order["status"]) =>
    setDemoItems((current) => current.map((order) => (order.id === orderId ? { ...order, status } : order)));

  const filtered = useMemo(
    () => (allOrders ?? []).filter((order) =>
      filter === "All Orders" ||
      (filter === "To Ship" && ["packed", "ready_for_pickup"].includes(order.status)) ||
      (filter === "In Progress" && ["ordered", "being_made"].includes(order.status)) ||
      (filter === "Completed" && ["out_for_delivery", "delivered", "completed"].includes(order.status)),
    ),
    [filter, allOrders],
  );

  const advance = async (order: Order) => {
    const nextStatus = getNextOrderStatus(order);
    if (!nextStatus) return;
    if (isDemoOrder(order.id)) {
      setDemoStatus(order.id, nextStatus);
      setToast(t("{id} moved to {status}", { id: order.id, status: t(getOrderStatusLabel(nextStatus)) }));
      return;
    }
    try {
      await updateOrderStatus(order.id, nextStatus);
      setToast(t("{id} moved to {status}", { id: order.id, status: t(getOrderStatusLabel(nextStatus)) }));
    } catch (error) {
      setToast(getFirestoreErrorMessage(error, "Could not save the new status."));
    }
  };

  const verifyPin = async (order: Order) => {
    const enteredPin = pinValues[order.id]?.trim();
    if (enteredPin !== order.pickupPin) {
      setToast("PIN does not match. Order was not completed.");
      return;
    }
    if (isDemoOrder(order.id)) {
      setDemoStatus(order.id, "completed");
      setToast("Pickup PIN verified. Order completed.");
      return;
    }
    try {
      await updateOrderStatus(order.id, "completed");
      setToast("Pickup PIN verified. Order completed.");
    } catch (error) {
      setToast(getFirestoreErrorMessage(error, "PIN matched, but the status update failed."));
    }
  };

  return (
    <AppShell role="artisan">
      <header className="flex items-center justify-between border-b border-border p-4">
        <div>
          <p className="text-xs font-bold uppercase text-honeyBrown">{t("Smart Logistics")}</p>
          <h1 className="text-xl font-bold text-textPrimary">{t("Orders & Management")}</h1>
        </div>
        <VoiceButton compact onClick={() => openVoiceNav()} />
      </header>

      <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-border px-4">
        {artisanOrderFilters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`shrink-0 cursor-pointer border-b-2 py-3 text-sm font-semibold hover:text-primary ${filter === item ? "border-primary text-primary" : "border-transparent text-textSecondary"}`}>{t(item)}</button>
        ))}
      </div>

      <section className="grid gap-4 p-4 lg:grid-cols-2 lg:gap-5 lg:p-6">
        {items && filtered.length === 0 ? <p className="rounded-md border border-brand-border bg-white p-4 text-center text-sm text-textSecondary">{t("No orders yet")}</p> : null}
        {filtered.map((order) => (
          <article key={order.id} className="rounded-md border border-brand-border bg-white p-4">
            <div className="flex justify-between gap-3">
              <div>
                <p className="text-xs text-textSecondary">{order.id} {"\u2022"} {formatOrderDate(order.createdAt, lang)}</p>
                <h2 className="font-bold text-textPrimary">{order.productName}</h2>
                <p className="mt-1 text-sm">{t("Qty {count}", { count: order.quantity ?? 1 })} {"\u2022"} {rupees(order.totalAmount)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="mt-3 rounded-md bg-surface p-3 text-sm">
              <p className="font-semibold">{order.buyerName || t("Buyer")}</p>
              <p className="text-textSecondary">{order.buyerPhone ?? "+91 98765 43210"}</p>
            </div>

            <LogisticsPanel order={order} />
            <OrderStatusStepper status={order.status} deliveryType={order.deliveryType} compact />

            {getNextOrderStatus(order) ? (
              <button onClick={() => advance(order)} className="mt-4 w-full cursor-pointer rounded-md bg-primary py-2.5 text-sm font-semibold text-white hover:bg-honeyBrown">
                {tx(getAdvanceLabel(order))}
              </button>
            ) : null}

            {isPickupOrder(order) && order.status === "ready_for_pickup" ? (
              <div className="mt-4 rounded-md border border-brand-border bg-white p-3">
                <label className="text-xs font-bold uppercase text-honeyBrown" htmlFor={`pin-${order.id}`}>{t("Verify PIN")}</label>
                <div className="mt-2 flex gap-2">
                  <input id={`pin-${order.id}`} value={pinValues[order.id] ?? ""} onChange={(event) => setPinValues((current) => ({ ...current, [order.id]: event.target.value.replace(/\D/g, "").slice(0, 4) }))} inputMode="numeric" placeholder={t("4-digit PIN")} className="min-w-0 flex-1 rounded-md border border-brand-border bg-white px-3 py-2 text-sm font-semibold tracking-[0.25em] outline-none focus:border-primary" />
                  <button type="button" onClick={() => verifyPin(order)} className="shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-honeyBrown">{t("Verify")}</button>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}

function LogisticsPanel({ order }: { order: Order }) {
  const { t, num, rupees } = useT();
  if (isPickupOrder(order)) {
    return (
      <div className="mt-3 rounded-md border border-brand-border bg-white p-3 text-sm">
        <p className="flex items-center gap-2 font-bold text-textPrimary"><KeyRound className="h-4 w-4 text-primary" /> {t("Click & Collect")}</p>
        <p className="mt-2 text-textSecondary"><MapPin className="mr-1 inline h-4 w-4 text-primary" /> {order.pickupAddress}</p>
        <p className="mt-1 text-xs text-textSecondary">{t("Coordinates: {value}", { value: order.pickupCoordinates ?? "" })}</p>
        {order.status === "completed" ? <p className="mt-2 flex items-center gap-2 font-semibold text-success"><CheckCircle2 className="h-4 w-4" /> {t("PIN verified and pickup completed")}</p> : <p className="mt-2 text-textSecondary">{t("Complete this order only after matching the buyer's 4-digit PIN.")}</p>}
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-md border border-brand-border bg-white p-3 text-sm">
      <p className="flex items-center gap-2 font-bold text-textPrimary"><Truck className="h-4 w-4 text-primary" /> {t("Hyperlocal Delivery")}</p>
      <p className="mt-2 text-textSecondary">{t("Distance: {km} km", { km: order.deliveryDistanceKm === undefined ? "--" : num(order.deliveryDistanceKm, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) })} {"\u2022"} {t("Fee")}: {rupees(order.deliveryFee ?? 0)}</p>
      <p className="mt-1 text-textSecondary">{["packed", "out_for_delivery", "delivered"].includes(order.status) ? t("Partner Assigned: {name}", { name: getDeliveryPartner(order.id) }) : t("A local delivery partner will be assigned once this order is marked Packed.")}</p>
    </div>
  );
}
