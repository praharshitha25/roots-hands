"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Circle, CreditCard, MapPin, PackageCheck, Plus, Store } from "lucide-react";
import AppShell from "@/components/AppShell";
import ToastNotification from "@/components/ToastNotification";
import { useAuth } from "@/context/AuthContext";
import { artisans, checkoutAddress, deliveryMethods, paymentOptions, products, type DeliveryMethod, type Order } from "@/lib/mockData";
import { findArtisan } from "@/lib/helpers";
import { getArtisanLocation, getDeliveryFee, getPickupPin, getSeededDistanceKm } from "@/lib/logistics";
import { createSmartOrderId, upsertSmartOrder } from "@/lib/orderStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [delivery, setDelivery] = useState<DeliveryMethod>(deliveryMethods[0]);
  const [payment, setPayment] = useState<string>("upi");
  const [success, setSuccess] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<string>("");

  const [orderId, setOrderId] = useState(() => `ORD-${2406 + (user?.uid ? user.uid.length : 0)}`);
  const profileName = profile?.name.trim() ?? "";
  const product = products[0];
  const artisan = findArtisan(artisans, product.artisanId);
  const artisanLocation = getArtisanLocation(artisan);
  const quantity = 1;
  const distanceKm = useMemo(() => getSeededDistanceKm(orderId), [orderId]);
  const deliveryFee = delivery.id === "delivery" ? getDeliveryFee(distanceKm) : 0;
  const pickupPin = useMemo(() => getPickupPin(orderId), [orderId]);
  const total = useMemo(() => product.price * quantity + deliveryFee, [deliveryFee, product.price]);

  useEffect(() => {
    if (user?.uid) setOrderId(createSmartOrderId());
  }, [user?.uid]);

  const goBack = () => {
    if (step > 1) {
      setStep((current) => current - 1);
      return;
    }
    router.back();
  };

  const confirmPayment = async () => {
    if (!user) {
      setToast("Sign in before placing an order.");
      return;
    }

    const nextOrder: Order = {
      id: orderId,
      productId: product.id,
      artisanId: product.artisanId,
      status: "ordered",
      deliveryType: delivery.id === "delivery" ? "Hyperlocal Delivery" : "Click & Collect",
      totalAmount: total,
      createdAt: "Today",
      productName: product.title,
      artisanName: artisan?.name ?? "Artisan Connect Artisan",
      buyerName: profileName,
      buyerUid: user.uid,
      buyerPhone: checkoutAddress.phone,
      quantity,
      deliveryDistanceKm: delivery.id === "delivery" ? distanceKm : undefined,
      deliveryFee,
      pickupPin: delivery.id === "pickup" ? pickupPin : undefined,
      pickupAddress: delivery.id === "pickup" ? artisanLocation.address : undefined,
      pickupCoordinates: delivery.id === "pickup" ? artisanLocation.coordinates : undefined,
    };

    try {
      await upsertSmartOrder(nextOrder);
      setConfirmedOrder(nextOrder);
      setSuccess(true);
    } catch (error) {
      setToast("Could not save the simulated order. Check Firestore configuration and try again.");
    }
  };

  if (success) {
    return (
      <AppShell>
        <section className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-success">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-textPrimary">Order Placed!</h1>
          <p className="mt-2 text-sm text-textSecondary">Order ID {confirmedOrder?.id ?? orderId}</p>
          {confirmedOrder?.deliveryType === "Click & Collect" ? (
            <article className="mt-5 w-full rounded-md border border-brand-border bg-white p-4 text-left">
              <p className="text-xs font-bold uppercase text-honeyBrown">Pickup PIN</p>
              <p className="mt-2 text-3xl font-black tracking-[0.35em] text-textPrimary">{confirmedOrder.pickupPin}</p>
              <p className="mt-3 text-sm leading-6 text-textSecondary">Show this PIN at {confirmedOrder.pickupAddress}. The artisan will verify it before completing pickup.</p>
            </article>
          ) : (
            <article className="mt-5 w-full rounded-md border border-brand-border bg-white p-4 text-left">
              <p className="text-sm font-bold text-textPrimary">Smart Logistics</p>
              <p className="mt-2 text-sm text-textSecondary">A local delivery partner will be assigned once your order is marked Packed.</p>
            </article>
          )}
          <button type="button" onClick={() => router.push("/orders")} className="mt-6 w-full cursor-pointer rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
            Track Order
          </button>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <header className="border-b border-border px-4 py-5">
        <div className="flex items-center gap-3">
          <button type="button" onClick={goBack} className="flex h-10 w-10 items-center justify-center rounded-full border border-honeyBrown/25 bg-white text-primary shadow-sm transition hover:bg-primaryLight" aria-label="Back">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-xl font-bold text-textPrimary">Checkout</h1>
        </div>
        <div className="mt-4 flex items-center gap-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex flex-1 items-center gap-2">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${step >= item ? "bg-primary text-white" : "bg-surface text-textSecondary"}`}>{item}</div>
              {item < 3 ? <div className={`h-1 flex-1 rounded-full ${step > item ? "bg-primary" : "bg-border"}`} /> : null}
            </div>
          ))}
        </div>
      </header>

      <section className="space-y-4 p-4">
        {step === 1 ? (
          <>
            <h2 className="text-lg font-bold text-textPrimary">Delivery Address</h2>
            <article className="rounded-md border border-brand-border bg-white p-4">
              <div className="flex items-start gap-3">
                <Circle className="mt-1 h-4 w-4 fill-primary text-primary" />
                <div>
                  <p className="font-bold text-textPrimary">Saved Addresses</p>
                  <p className="mt-2 text-sm font-semibold text-textPrimary">{checkoutAddress.label}{profileName ? <> {"\u2022"} {profileName}</> : null}</p>
                  <p className="mt-1 text-sm leading-6 text-textSecondary">{checkoutAddress.address}</p>
                  <p className="mt-1 text-sm text-textSecondary">{checkoutAddress.phone}</p>
                </div>
              </div>
            </article>
            <button type="button" onClick={() => setToast("Address form opened")} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown px-4 py-3 font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
              <Plus className="h-4 w-4" /> Add New Address
            </button>
            <CheckoutStepNav onBack={goBack} onNext={() => setStep(2)} nextLabel="Next" />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <div>
              <p className="text-xs font-bold uppercase text-honeyBrown">Smart Logistics</p>
              <h2 className="mt-1 text-lg font-bold text-textPrimary">Choose Delivery Flow</h2>
            </div>
            {deliveryMethods.map((method) => {
              const active = delivery.id === method.id;
              return (
                <button key={method.id} type="button" onClick={() => setDelivery(method)} className={`w-full cursor-pointer rounded-md border p-4 text-left transition hover:border-brand-border ${active ? "border-brand-border bg-white" : "border-brand-border bg-white"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-textPrimary">{method.title}</h3>
                      <p className="text-sm font-semibold text-primary">{method.subtitle}</p>
                    </div>
                    <span className={`mt-1 h-5 w-5 rounded-full border ${active ? "border-primary bg-primary shadow-[inset_0_0_0_4px_white]" : "border-border"}`} />
                  </div>
                  {method.id === "delivery" ? (
                    <div className="mt-4 grid gap-2 rounded-md border border-brand-border bg-white p-3 text-sm text-textSecondary">
                      <p><MapPin className="mr-1 inline h-4 w-4 text-primary" /> Distance: {distanceKm.toFixed(1)} km</p>
                      <p>Delivery fee: {"\u20B9"}{deliveryFee} at {"\u20B9"}15/km</p>
                      <p>A local delivery partner will be assigned once your order is marked Packed.</p>
                    </div>
                  ) : (
                    <div className="mt-4 grid gap-2 rounded-md border border-brand-border bg-white p-3 text-sm text-textSecondary">
                      <p><Store className="mr-1 inline h-4 w-4 text-primary" /> {artisanLocation.address}</p>
                      <p>Coordinates: {artisanLocation.coordinates}</p>
                      <p>Pickup PIN will be generated after payment and stored on the order document.</p>
                    </div>
                  )}
                </button>
              );
            })}
            <CheckoutStepNav onBack={goBack} onNext={() => setStep(3)} nextLabel="Next" />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h2 className="text-lg font-bold text-textPrimary">Payment</h2>
            <article className="rounded-md border border-brand-border bg-white p-4">
              <h3 className="font-bold text-textPrimary">Order Summary</h3>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3"><span>{product.title} x {quantity}</span><span>{"\u20B9"}{product.price.toLocaleString("en-IN")}</span></div>
                <div className="flex justify-between gap-3 text-textSecondary"><span>{delivery.id === "delivery" ? `Delivery (${distanceKm.toFixed(1)} km)` : "Click & Collect"}</span><span>{"\u20B9"}{deliveryFee}</span></div>
                <div className="flex justify-between gap-3 border-t border-border pt-2 font-bold text-textPrimary"><span>Total</span><span>{"\u20B9"}{total.toLocaleString("en-IN")}</span></div>
              </div>
            </article>
            <div className="space-y-2">
              {paymentOptions.map((option) => (
                <button key={option.id} type="button" onClick={() => setPayment(option.id)} className={`flex w-full cursor-pointer items-center justify-between rounded-md border p-4 transition hover:border-brand-border ${payment === option.id ? "border-brand-border bg-white" : "border-brand-border bg-white"}`}>
                  <span className="flex items-center gap-2 font-semibold text-textPrimary"><CreditCard className="h-4 w-4" /> {option.label}</span>
                  <span className={`h-4 w-4 rounded-full border ${payment === option.id ? "border-primary bg-primary" : "border-border"}`} />
                </button>
              ))}
            </div>
            <CheckoutStepNav onBack={goBack} onNext={confirmPayment} nextLabel={`Pay Securely ${"\u20B9"}${total.toLocaleString("en-IN")}`} icon="pay" />
          </>
        ) : null}
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}

interface CheckoutStepNavProps { onBack: () => void; onNext: () => void; nextLabel: string; icon?: "pay"; }

function CheckoutStepNav({ onBack, onNext, nextLabel, icon }: CheckoutStepNavProps) {
  return (
    <div className="grid grid-cols-2 gap-3 pt-2">
      <button type="button" onClick={onBack} className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown bg-white px-4 py-3 font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
        <ChevronLeft className="h-4 w-4" /> Back
      </button>
      <button type="button" onClick={onNext} className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
        {icon === "pay" ? <PackageCheck className="h-4 w-4" /> : null}
        {nextLabel}
        {icon === "pay" ? null : <ChevronRight className="h-4 w-4" />}
      </button>
    </div>
  );
}
