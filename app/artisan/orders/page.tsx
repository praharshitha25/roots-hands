"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, KeyRound, MapPin, Truck } from "lucide-react";
import AppShell from "@/components/AppShell";
import OrderStatusStepper from "@/components/OrderStatusStepper";
import ToastNotification from "@/components/ToastNotification";
import StatusBadge from "@/components/StatusBadge";
import VoiceButton from "@/components/VoiceButton";
import { artisanOrderFilters, type Order } from "@/lib/mockData";
import { formatOrderDate } from "@/lib/helpers";
import { getFirestoreErrorMessage } from "@/lib/firebase";
import { getAdvanceLabel, getDeliveryPartner, getNextOrderStatus, isDeliveryOrder, isPickupOrder } from "@/lib/logistics";
import { subscribeArtisanOrders, updateOrderStatus } from "@/lib/orderStore";
import { useAuth } from "@/context/AuthContext";

export default function ArtisanOrdersPage() {
  const [filter, setFilter] = useState("All Orders");
  const [items, setItems] = useState<Order[] | null>(null);
  const [toast, setToast] = useState("");
  const [pinValues, setPinValues] = useState<Record<string, string>>({});

  const { myArtisanId } = useAuth();

  useEffect(() => {
    if (!myArtisanId) return;
    return subscribeArtisanOrders(myArtisanId, setItems, (error) => setToast(getFirestoreErrorMessage(error, "Could not load orders.")));
  }, [myArtisanId]);

  const filtered = useMemo(
    () => (items ?? []).filter((order) =>
      filter === "All Orders" ||
      (filter === "To Ship" && ["packed", "ready_for_pickup"].includes(order.status)) ||
      (filter === "In Progress" && ["ordered", "being_made"].includes(order.status)) ||
      (filter === "Completed" && ["out_for_delivery", "delivered", "completed"].includes(order.status)),
    ),
    [filter, items],
  );

  const advance = async (order: Order) => {
    const nextStatus = getNextOrderStatus(order);
    if (!nextStatus) return;
    try {
      await updateOrderStatus(order.id, nextStatus);
      setToast(`${order.id} moved to ${nextStatus.replaceAll("_", " ")}`);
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
          <p className="text-xs font-bold uppercase text-honeyBrown">Smart Logistics</p>
          <h1 className="text-xl font-bold text-textPrimary">Orders &amp; Management</h1>
        </div>
        <VoiceButton compact onClick={() => setToast("Voice command ready")} />
      </header>

      <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-border px-4">
        {artisanOrderFilters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`shrink-0 cursor-pointer border-b-2 py-3 text-sm font-semibold hover:text-primary ${filter === item ? "border-primary text-primary" : "border-transparent text-textSecondary"}`}>{item}</button>
        ))}
      </div>

      <section className="grid gap-4 p-4 lg:grid-cols-2 lg:gap-5 lg:p-6">
        {items && filtered.length === 0 ? <p className="rounded-md border border-brand-border bg-white p-4 text-center text-sm text-textSecondary">No orders yet</p> : null}
        {filtered.map((order) => (
          <article key={order.id} className="rounded-md border border-brand-border bg-white p-4">
            <div className="flex justify-between gap-3">
              <div>
                <p className="text-xs text-textSecondary">{order.id} {"\u2022"} {formatOrderDate(order.createdAt)}</p>
                <h2 className="font-bold text-textPrimary">{order.productName}</h2>
                <p className="mt-1 text-sm">Qty {order.quantity ?? 1} {"\u2022"} {"\u20B9"}{order.totalAmount.toLocaleString("en-IN")}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="mt-3 rounded-md bg-surface p-3 text-sm">
              <p className="font-semibold">{order.buyerName || "Buyer"}</p>
              <p className="text-textSecondary">{order.buyerPhone ?? "+91 98765 43210"}</p>
            </div>

            <LogisticsPanel order={order} />
            <OrderStatusStepper status={order.status} deliveryType={order.deliveryType} compact />

            {getNextOrderStatus(order) ? (
              <button onClick={() => advance(order)} className="mt-4 w-full cursor-pointer rounded-md bg-primary py-2.5 text-sm font-semibold text-white hover:bg-honeyBrown">
                {getAdvanceLabel(order)}
              </button>
            ) : null}

            {isPickupOrder(order) && order.status === "ready_for_pickup" ? (
              <div className="mt-4 rounded-md border border-brand-border bg-white p-3">
                <label className="text-xs font-bold uppercase text-honeyBrown" htmlFor={`pin-${order.id}`}>Verify PIN</label>
                <div className="mt-2 flex gap-2">
                  <input id={`pin-${order.id}`} value={pinValues[order.id] ?? ""} onChange={(event) => setPinValues((current) => ({ ...current, [order.id]: event.target.value.replace(/\D/g, "").slice(0, 4) }))} inputMode="numeric" placeholder="4-digit PIN" className="min-w-0 flex-1 rounded-md border border-brand-border bg-white px-3 py-2 text-sm font-semibold tracking-[0.25em] outline-none focus:border-primary" />
                  <button type="button" onClick={() => verifyPin(order)} className="shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-honeyBrown">Verify</button>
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
  if (isPickupOrder(order)) {
    return (
      <div className="mt-3 rounded-md border border-brand-border bg-white p-3 text-sm">
        <p className="flex items-center gap-2 font-bold text-textPrimary"><KeyRound className="h-4 w-4 text-primary" /> Click & Collect</p>
        <p className="mt-2 text-textSecondary"><MapPin className="mr-1 inline h-4 w-4 text-primary" /> {order.pickupAddress}</p>
        <p className="mt-1 text-xs text-textSecondary">Coordinates: {order.pickupCoordinates}</p>
        {order.status === "completed" ? <p className="mt-2 flex items-center gap-2 font-semibold text-success"><CheckCircle2 className="h-4 w-4" /> PIN verified and pickup completed</p> : <p className="mt-2 text-textSecondary">Complete this order only after matching the buyer's 4-digit PIN.</p>}
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-md border border-brand-border bg-white p-3 text-sm">
      <p className="flex items-center gap-2 font-bold text-textPrimary"><Truck className="h-4 w-4 text-primary" /> Hyperlocal Delivery</p>
      <p className="mt-2 text-textSecondary">Distance: {order.deliveryDistanceKm?.toFixed(1) ?? "--"} km {"\u2022"} Fee: {"\u20B9"}{order.deliveryFee ?? 0}</p>
      <p className="mt-1 text-textSecondary">{["packed", "out_for_delivery", "delivered"].includes(order.status) ? `Partner Assigned: ${getDeliveryPartner(order.id)}` : "A local delivery partner will be assigned once this order is marked Packed."}</p>
    </div>
  );
}
