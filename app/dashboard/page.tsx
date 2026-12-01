"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarCheck, Clock3, IndianRupee, MessageCircle, PackageCheck, ShoppingBag, WalletCards, type LucideIcon } from "lucide-react";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import BottomSheet from "@/components/BottomSheet";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import StatusBadge from "@/components/StatusBadge";
import ToastNotification from "@/components/ToastNotification";
import VoiceButton from "@/components/VoiceButton";
import { useAuth } from "@/context/AuthContext";
import { demoOrders, hasDemoData } from "@/lib/demo";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";
import { announcements, dashboardStats, products, type Order, voiceCommandExamples } from "@/lib/mockData";
import { getDeliveryPartner, isDeliveryOrder, isPickupOrder } from "@/lib/logistics";
import { getFirestoreErrorMessage } from "@/lib/firebase";
import { subscribeArtisanOrders } from "@/lib/orderStore";

const statIcons: Record<string, LucideIcon> = {
  today: ShoppingBag,
  pending: Clock3,
  earnings: IndianRupee,
  balance: WalletCards,
};

export default function DashboardPage() {
  const { profile, myArtisanId, user } = useAuth();
  const { t, tx, rupees } = useT();
  const [voice, setVoice] = useState(false);
  const [response, setResponse] = useState(false);
  const [recentOrders, setRecentOrders] = useState<Order[] | null>(null);
  const shownOrders = recentOrders && hasDemoData(user) ? [...recentOrders, ...demoOrders] : recentOrders;
  const [toast, setToast] = useState("");

  const profileName = profile?.name.trim() ?? "";

  useEffect(() => {
    if (!myArtisanId) return;
    return subscribeArtisanOrders(myArtisanId, setRecentOrders, (error) => setToast(getFirestoreErrorMessage(error, "Could not load recent orders.")));
  }, [myArtisanId]);

  useEffect(() => {
    if (!voice) {
      setResponse(false);
      return;
    }
    const t = window.setTimeout(() => setResponse(true), 2000);
    return () => window.clearTimeout(t);
  }, [voice]);

  return (
    <AppShell role="artisan">
      <header className="border-b border-border bg-gradient-to-br from-white via-creamBrown to-sandBrown p-4 shadow-sm lg:rounded-t-[28px] lg:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <AvatarBubble initials={getInitials(profileName)} size="md" ring />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-honeyBrown">{t("Artisan workspace")}</p>
              <h1 className="truncate text-lg font-bold text-black lg:text-2xl">{profileName ? t("Namaste, {name}!", { name: profileName }) : t("Namaste!")} {"\u{1F64F}"}</h1>
            </div>
          </div>
          <VoiceButton onClick={() => setVoice(true)} />
        </div>
      </header>

      <section className="grid grid-cols-2 gap-3 p-4 lg:grid-cols-4 lg:gap-5 lg:p-6">
        {dashboardStats.map((stat) => {
          const Icon = statIcons[stat.id] ?? PackageCheck;
          return (
            <article key={stat.id} className="group rounded-2xl border border-brand-border bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-terracotta text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-terracotta px-2 py-1 text-[10px] font-bold text-white">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.change}
                </span>
              </div>
              <p className="mt-4 text-xs text-textSecondary">{t(stat.label)}</p>
              <p className="mt-1 text-2xl font-bold text-black">{stat.value}</p>
            </article>
          );
        })}
      </section>

      <Section title="Recent Orders">
        <div className="space-y-3">
          {shownOrders?.length === 0 ? <p className="rounded-2xl border border-brand-border bg-white p-3 text-center text-sm text-textSecondary">{t("No orders yet")}</p> : null}
          {(shownOrders ?? []).slice(0, 3).map((order) => {
            const product = products.find((item) => item.id === order.productId);
            return (
              <article key={order.id} className="flex items-center justify-between gap-3 rounded-2xl border border-brand-border bg-white p-3 shadow-sm transition hover:border-brand-border hover:shadow-md">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-brand-border bg-white">
                    <PlaceholderMedia label={order.productName} ratio="square" tone="clay" src={product?.images[0]} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-textSecondary">{order.id}</p>
                    <p className="truncate text-sm font-bold text-black">{order.productName}</p>
                    <p className="truncate text-xs text-textSecondary">{getLogisticsSummary(order, t)}</p>
                  </div>
                </div>
                <StatusBadge status={order.status} />
              </article>
            );
          })}
        </div>
      </Section>

      <Section title="Announcements">
        <div className="space-y-3">
          {announcements.map((item) => {
            const Icon = item.type === "booking" ? CalendarCheck : item.type === "payout" ? IndianRupee : MessageCircle;
            return (
              <article key={item.id} className="flex gap-3 rounded-2xl border border-brand-border bg-white p-3 shadow-sm transition hover:border-brand-border hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-terracotta text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-bold text-black">{tx(item.title)}</p>
                    <span className="shrink-0 rounded-full bg-brand-terracotta px-2 py-1 text-[10px] font-semibold text-white">{tx(item.createdAt)}</span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-textSecondary">{tx(item.detail)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <section className="p-4 lg:px-6">
        <h2 className="font-bold text-black">{t("Try saying:")}</h2>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {voiceCommandExamples.map((command) => (
            <button key={command} onClick={() => setVoice(true)} className="shrink-0 cursor-pointer rounded-full border border-brand-border bg-white px-3 py-2 text-xs font-semibold shadow-sm transition hover:border-primary hover:bg-primaryLight hover:text-primary">
              {tx(command)}
            </button>
          ))}
        </div>
      </section>

      <BottomSheet open={voice} onClose={() => setVoice(false)} title="Voice Command">
        <div className="py-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center">
            <VoiceButton active={!response} onClick={() => setResponse(false)} compact />
          </div>
          <h3 className="mt-3 text-lg font-bold">{response ? t("Here's what I found") : t("Listening...")}</h3>
          <p className="mx-auto mt-2 max-w-72 text-sm leading-6 text-textSecondary">
            {response ? t("Your available balance is {amount}. Your next payout is scheduled for Monday.", { amount: rupees(12400) }) : t("Say a command about orders, earnings, or products.")}
          </p>
        </div>
      </BottomSheet>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}

function getLogisticsSummary(order: Order, t: (key: TKey, vars?: Record<string, string>) => string) {
  if (isPickupOrder(order)) return order.status === "completed" ? t("Pickup completed") : t("Click & Collect");
  if (isDeliveryOrder(order)) return ["packed", "out_for_delivery", "delivered"].includes(order.status) ? t("Partner: {name}", { name: getDeliveryPartner(order.id) }) : t("Partner after Packed");
  return order.buyerName ?? "";
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function Section({ title, children }: { title: TKey; children: React.ReactNode }) {
  const { t } = useT();
  return (
    <section className="border-t border-border px-4 py-5 lg:px-6">
      <h2 className="font-bold text-black">{t(title)}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

