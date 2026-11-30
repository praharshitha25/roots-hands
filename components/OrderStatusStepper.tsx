"use client";

import type { Order } from "@/lib/mockData";
import { useT } from "@/context/LanguageContext";
import { getOrderStatusLabel } from "@/lib/helpers";
import { isPickupOrder } from "@/lib/logistics";

interface OrderStatusStepperProps { status: Order["status"]; deliveryType?: Order["deliveryType"]; compact?: boolean; }

const deliverySteps: Order["status"][] = ["ordered", "being_made", "packed", "out_for_delivery", "delivered"];
const pickupSteps: Order["status"][] = ["ordered", "being_made", "packed", "ready_for_pickup", "completed"];

export default function OrderStatusStepper({ status, deliveryType = "Hyperlocal Delivery", compact = false }: OrderStatusStepperProps) {
  const { tx } = useT();
  const steps = isPickupOrder({ deliveryType }) ? pickupSteps : deliverySteps;
  const current = steps.findIndex((step) => step === status);
  const currentIndex = current >= 0 ? current : steps.length - 1;

  return (
    <div className="mt-5">
      <div className="flex items-center">
        {steps.map((step, index) => (
          <div key={step} className="flex flex-1 items-center last:flex-none">
            <div className={`rounded-full ${compact ? "h-3 w-3" : "h-4 w-4"} ${index <= currentIndex ? "bg-primary" : "bg-border"} ${index === currentIndex ? "animate-pulse ring-4 ring-primaryLight" : ""}`} />
            {index < steps.length - 1 ? <div className={`h-1 flex-1 ${index < currentIndex ? "bg-primary" : "bg-border"}`} /> : null}
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1">
        {steps.map((step) => (
          <span key={step} className="text-center text-[9px] leading-3 text-textSecondary">{tx(getOrderStatusLabel(step))}</span>
        ))}
      </div>
    </div>
  );
}
