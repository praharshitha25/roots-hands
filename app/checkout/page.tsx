"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, Circle, CreditCard, MapPin, Plus } from "lucide-react";
import AppShell from "@/components/AppShell";
import ToastNotification from "@/components/ToastNotification";
import { checkoutAddress, deliveryMethods, paymentOptions, products, type DeliveryMethod } from "@/lib/mockData";

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [delivery, setDelivery] = useState<DeliveryMethod>(deliveryMethods[0]);
  const [payment, setPayment] = useState<string>("upi");
  const [success, setSuccess] = useState<boolean>(false);
  const [toast, setToast] = useState<string>("");
  const product = products[0];
  const quantity = 1;
  const total = useMemo(() => product.price * quantity + delivery.fee, [delivery.fee, product.price]);

  if (success) {
    return (
      <AppShell>
        <section className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-success">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-textPrimary">Order Placed!</h1>
          <p className="mt-2 text-sm text-textSecondary">Order ID ORD-2406</p>
          <button type="button" onClick={() => router.push("/orders")} className="mt-6 w-full cursor-pointer rounded-md bg-primary px-4 py-3 font-semibold text-white transition hover:bg-violet-700">
            Track Order
          </button>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <header className="border-b border-border px-4 py-5">
        <h1 className="text-xl font-bold text-textPrimary">Checkout</h1>
        <div className="mt-4 flex items-center gap-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex flex-1 items-center gap-2">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${step >= item ? "bg-primary text-white" : "bg-surface text-textSecondary"}`}>
                {item}
              </div>
              {item < 3 ? <div className={`h-1 flex-1 rounded-full ${step > item ? "bg-primary" : "bg-border"}`} /> : null}
            </div>
          ))}
        </div>
      </header>

      <section className="space-y-4 p-4">
        {step === 1 ? (
          <>
            <h2 className="text-lg font-bold text-textPrimary">Delivery Address</h2>
            <article className="rounded-md border-2 border-primary bg-primaryLight p-4">
              <div className="flex items-start gap-3">
                <Circle className="mt-1 h-4 w-4 fill-primary text-primary" />
                <div>
                  <p className="font-bold text-textPrimary">Saved Addresses</p>
                  <p className="mt-2 text-sm font-semibold text-textPrimary">{checkoutAddress.label} • {checkoutAddress.name}</p>
                  <p className="mt-1 text-sm leading-6 text-textSecondary">{checkoutAddress.address}</p>
                  <p className="mt-1 text-sm text-textSecondary">{checkoutAddress.phone}</p>
                </div>
              </div>
            </article>
            <button type="button" onClick={() => setToast("Address form opened")} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border px-4 py-3 font-semibold text-textPrimary transition hover:border-primary hover:bg-primaryLight">
              <Plus className="h-4 w-4" /> Add New Address
            </button>
            <ContinueButton onClick={() => setStep(2)} />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h2 className="text-lg font-bold text-textPrimary">Delivery Method</h2>
            {deliveryMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setDelivery(method)}
                className={`w-full cursor-pointer rounded-md border p-4 text-left transition hover:border-primary hover:bg-primaryLight ${
                  delivery.id === method.id ? "border-primary bg-primaryLight" : "border-border bg-background"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-textPrimary">{method.title} <span>{method.icon}</span></h3>
                    <p className="text-sm font-semibold text-primary">{method.subtitle}</p>
                  </div>
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-3 space-y-1">
                  {method.details.map((detail) => (
                    <p key={detail} className="text-sm text-textSecondary">{detail}</p>
                  ))}
                </div>
              </button>
            ))}
            <ContinueButton onClick={() => setStep(3)} />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h2 className="text-lg font-bold text-textPrimary">Payment</h2>
            <article className="rounded-md border border-border p-4">
              <h3 className="font-bold text-textPrimary">Order Summary</h3>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span>{product.title} x {quantity}</span>
                  <span>₹{product.price.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between gap-3 text-textSecondary">
                  <span>Delivery</span>
                  <span>₹{delivery.fee}</span>
                </div>
                <div className="flex justify-between gap-3 border-t border-border pt-2 font-bold text-textPrimary">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </article>
            <div className="space-y-2">
              {paymentOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPayment(option.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-md border p-4 transition hover:border-primary hover:bg-primaryLight ${
                    payment === option.id ? "border-primary bg-primaryLight" : "border-border"
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold text-textPrimary"><CreditCard className="h-4 w-4" /> {option.label}</span>
                  <span className={`h-4 w-4 rounded-full border ${payment === option.id ? "border-primary bg-primary" : "border-border"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setSuccess(true)} className="w-full cursor-pointer rounded-md bg-primary px-4 py-3 font-semibold text-white transition hover:bg-violet-700">
              Pay Securely ₹{total.toLocaleString("en-IN")}
            </button>
          </>
        ) : null}
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}

interface ContinueButtonProps {
  onClick: () => void;
}

function ContinueButton({ onClick }: ContinueButtonProps) {
  return (
    <button type="button" onClick={onClick} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-white transition hover:bg-violet-700">
      Continue <ChevronRight className="h-4 w-4" />
    </button>
  );
}

