"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Camera,
  Home,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
  ShoppingBasket,
  Store,
  UserRound,
  Video,
} from "lucide-react";
import CraftLogo from "@/components/CraftLogo";
import { useAuth } from "@/context/AuthContext";
import { BRAND } from "@/lib/brand";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

const activities = [
  { title: "Rajesh's Cane Baskets", detail: "Ready for pickup", tag: "Active", icon: ShoppingBasket },
  { title: "Poorna Pottery Collective", detail: "12 orders this week", tag: "Trending", icon: ShoppingBag },
  { title: "Lakshmi's Weaving Reel", detail: "Viewed 400+ times", tag: "New", icon: Camera },
] as const;

const problemCards = [
  { title: "Local Demand", detail: "Bring nearby buyers to workshop-ready crafts.", icon: ShoppingBasket, highlight: false },
  { title: "Simple Orders", detail: "Track requests, pickups, and repeat customers.", icon: ShoppingBag, highlight: true },
  { title: "Story-Led Selling", detail: "Turn reels and photos into visible product moments.", icon: Camera, highlight: false },
] as const;

const steps = [
  { title: "Discover", detail: "Customers find makers through craft reels.", icon: Video, highlight: false },
  { title: "Connect", detail: "Chats turn product questions into confident orders.", icon: MessageCircle, highlight: true },
  { title: "Receive", detail: "Pickup and delivery keep each order clear.", icon: PackageCheck, highlight: false },
] as const;

const personas = [
  { name: "Meera", role: "Basket Weaver", icon: UserRound },
  { name: BRAND.name, role: "Marketplace", icon: Store },
  { name: "Ananya", role: "Customer", icon: ShoppingBag },
] as const;

const audiences = [
  { title: "Artisans", detail: "For makers who want direct orders and visible stories.", icon: ShoppingBasket },
  { title: "Customers", detail: "For shoppers who want real craft with clear pickup or delivery.", icon: ShoppingBag },
] as const;

export default function HomePage() {
  const router = useRouter();
  const { user, role, loading } = useAuth();
  const { t } = useT();

  useEffect(() => {
    if (!loading && user) {
      router.replace(role === "artisan" ? "/dashboard" : "/feed");
    }
  }, [router, user, role, loading]);

  if (loading || user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brand-bg">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-border bg-white shadow-soft">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-border border-t-brand-brown" />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] bg-brand-bg text-text-primary">
      <nav className="flex h-20 items-center justify-between border-b border-brand-border bg-brand-cream px-16 text-text-primary">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <CraftLogo size="sm" showText={false} />
            <span className="text-xl font-bold text-text-primary">{BRAND.name}</span>
          </div>
          <Link href="/" className="flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-bold text-text-primary">
            <Home className="h-4 w-4" />
            {t("Home")}
          </Link>
          <LanguageSwitcher />
        </div>
        <div className="grid w-[360px] grid-cols-2 gap-3">
          <Link href="/auth" className="rounded-md bg-brand-brown px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-brown-dark">
            {t("I'm an Artisan")}
          </Link>
          <Link href="/auth" className="rounded-md bg-brand-brown px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-brown-dark">
            {t("I'm Shopping")}
          </Link>
        </div>
      </nav>

      <section className="grid grid-cols-[1fr_520px] gap-16 px-16 py-20">
        <div className="flex flex-col justify-center">
          <h1 className="text-7xl font-black leading-[1.02] tracking-normal text-black">
            <span className="block">{t("Where Craft")}</span>
            <span className="block text-brand-brown">{t("Meets Customer")}</span>
          </h1>
          <div className="mt-6 max-w-[560px] text-xl leading-8 text-text-muted">
            <span className="block">{t("A direct marketplace for handmade work, local pickup, and craft stories.")}</span>
            <span className="block">{t("Built for artisans who sell with trust and visibility.")}</span>
          </div>
          <div className="mt-10 flex gap-4">
            <Link href="/auth" className="rounded-md bg-brand-brown px-7 py-4 text-base font-bold text-white transition hover:bg-brand-brown-dark">
              {t("Start Selling")}
            </Link>
            <Link href="/auth" className="rounded-md border border-brand-brown bg-white px-7 py-4 text-base font-bold text-brand-brown transition hover:bg-brand-brown hover:text-white">
              {t("Browse Crafts")}
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-brand-border bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-bold uppercase text-text-muted">{t("Live Craft Activity")}</span>
            <span className="rounded-full bg-brand-terracotta px-3 py-1 text-xs font-bold text-white">{t("Now")}</span>
          </div>
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={activity.title}>
                  <div className="flex items-center gap-4 rounded-md border border-brand-border bg-white p-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-terracotta text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-base font-bold text-text-primary">{activity.title}</h2>
                      <span className="mt-1 block text-sm text-text-muted">{t(activity.detail)}</span>
                    </div>
                    <span className="rounded-full bg-brand-terracotta px-3 py-1 text-xs font-bold text-white">{t(activity.tag)}</span>
                  </div>
                  {index < activities.length - 1 ? <ArrowRight className="mx-auto mt-4 h-5 w-5 rotate-90 text-brand-brown" /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-16 py-14">
        <h2 className="text-4xl font-black text-text-primary">{t("Built For Real Craft Problems")}</h2>
        <div className="mt-8 grid grid-cols-3 gap-6">
          {problemCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="px-16 py-14">
        <h2 className="text-4xl font-black text-text-primary">{t("How {brand} Works", { brand: BRAND.name })}</h2>
        <div className="mt-8 grid grid-cols-3 gap-6">
          {steps.map((step) => (
            <FeatureCard key={step.title} {...step} />
          ))}
        </div>
      </section>

      <section className="px-16 py-14">
        <h2 className="text-4xl font-black text-text-primary">{t("A Living Craft Economy")}</h2>
        <div className="mt-8 rounded-md border border-brand-border bg-white p-8">
          <div className="flex items-center justify-between">
            {personas.map((persona, index) => {
              const Icon = persona.icon;
              return (
                <div key={persona.name} className="flex items-center gap-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-terracotta text-white">
                      <Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-text-primary">{persona.name}</h3>
                      <span className="text-sm font-semibold text-text-muted">{t(persona.role)}</span>
                    </div>
                  </div>
                  {index < personas.length - 1 ? <ArrowRight className="h-7 w-7 text-brand-brown" /> : null}
                </div>
              );
            })}
          </div>
          <div className="mt-8 inline-flex rounded-full border border-brand-border bg-brand-cream px-5 py-2 text-sm font-bold text-text-primary">
            {t("Meera the Basket Weaver - {brand} Marketplace - Ananya the Customer", { brand: BRAND.name })}
          </div>
        </div>
      </section>

      <section className="px-16 py-14">
        <h2 className="text-4xl font-black text-text-primary">{t("Who Is This For?")}</h2>
        <div className="mt-8 grid grid-cols-2 gap-6">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <article key={audience.title} className="rounded-md border border-brand-border bg-white p-7 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-terracotta text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-black text-text-primary">{t(audience.title)}</h3>
                <span className="mt-3 block text-base font-medium text-text-muted">{t(audience.detail)}</span>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="flex items-center justify-between border-t border-brand-border bg-brand-cream px-16 py-10">
        <div>
          <div className="flex items-center gap-3">
            <CraftLogo size="sm" showText={false} />
            <span className="text-2xl font-black text-text-primary">{BRAND.name}</span>
          </div>
          <span className="mt-2 block text-sm font-semibold text-text-muted">{t("Handmade stories, direct orders, local trust.")}</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-bold text-text-primary">
          <Link href="/auth">{t("About")}</Link>
          <Link href="/auth">{t("Contact")}</Link>
          <Link href="/auth">{t("Artisan Stories")}</Link>
          <a href="/images/CREDITS.md">{t("Photo credits")}</a>
        </div>
      </footer>
    </main>
  );
}

interface FeatureCardProps {
  title: TKey;
  detail: TKey;
  icon: React.ComponentType<{ className?: string }>;
  highlight: boolean;
}

function FeatureCard({ title, detail, icon: Icon, highlight }: FeatureCardProps) {
  const { t } = useT();
  const base = "rounded-md border p-7 shadow-soft";
  const tone = highlight ? "border-brand-terracotta bg-brand-terracotta text-white" : "border-brand-border bg-white text-text-primary";
  const iconTone = highlight ? "bg-white text-brand-terracotta" : "bg-brand-terracotta text-white";
  const detailTone = highlight ? "text-white" : "text-text-muted";

  return (
    <article className={`${base} ${tone}`}>
      <span className={`flex h-12 w-12 items-center justify-center rounded-full ${iconTone}`}>
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-2xl font-black">{t(title)}</h3>
      <span className={`mt-3 block text-base font-medium ${detailTone}`}>{t(detail)}</span>
    </article>
  );
}