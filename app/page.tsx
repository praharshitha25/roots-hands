"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Handshake, MessageCircle, Search, ShoppingBag, ShoppingCart, Truck } from "lucide-react";
import AvatarBubble from "@/components/AvatarBubble";
import CraftLogo from "@/components/CraftLogo";
import { artisans, products } from "@/lib/mockData";
import { useAuth } from "@/context/AuthContext";

const howItWorks = [
  { label: "Discover artisans", icon: Search },
  { label: "Buy direct, no middlemen", icon: ShoppingCart },
  { label: "Support real craft", icon: Handshake },
];

const offers = [
  { label: "Shop Products", icon: ShoppingBag },
  { label: "Book Workshops", icon: CalendarDays },
  { label: "Chat with Artisans", icon: MessageCircle },
  { label: "Track Orders", icon: Truck },
];

const landingProductImages = [
  "/landing-products/vase-blue.svg",
  "/landing-products/vase-marigold.svg",
];

export default function HomePage() {
  const router = useRouter();
  const { user, role, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace(role === "artisan" ? "/dashboard" : "/feed");
    }
  }, [router, user, role, loading]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (loading || user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-soft">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-background text-textPrimary shadow-soft md:max-w-[700px] md:rounded-[32px] md:border md:border-white/70 md:shadow-[0_24px_80px_rgba(26,22,20,0.18)] lg:my-6 lg:max-w-6xl">
      <nav className={`sticky top-0 z-50 flex items-center justify-between px-4 py-3 transition md:px-6 lg:px-8 ${scrolled ? "bg-background/95 shadow-soft backdrop-blur" : "bg-transparent"}`}>
        <CraftLogo size="sm" />
        <div className="flex items-center gap-3">
          <Link href="/auth" className="text-sm font-semibold text-honeyBrown">Login</Link>
          <Link href="/auth" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-honeyBrown">Sign Up</Link>
        </div>
      </nav>

      <section className="bg-background px-4 pb-8 pt-5 md:px-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-14 lg:pt-10">
        <h1 className="font-heading text-4xl font-bold leading-tight text-black lg:col-start-1 lg:text-6xl">Handmade. Real. Yours.</h1>
        <p className="mt-3 text-sm text-textSecondary lg:col-start-1 lg:max-w-md lg:text-base">Shop Indian artisans through a social marketplace.</p>
        <div className="mt-6 rounded-3xl bg-white p-3 shadow-soft lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0">
          <div className="overflow-hidden rounded-[24px] border border-border bg-white">
            <div className="flex items-center justify-between border-b border-border bg-creamBrown px-3 py-2">
              <CraftLogo size="sm" />
              <div className="h-8 w-8 rounded-full bg-sandBrown" />
            </div>
            <div className="space-y-3 p-3">
              {products.slice(0, 2).map((product, index) => {
                const artisan = artisans.find((item) => item.id === product.artisanId) ?? artisans[index];
                return (
                  <article key={product.id} className="overflow-hidden rounded-2xl border border-border bg-white">
                    <div className="flex items-center gap-2 px-3 py-2">
                      <AvatarBubble initials={artisan.avatar} size="sm" ring />
                      <div>
                        <p className="text-xs font-semibold text-black">{artisan.name}</p>
                        <p className="text-[10px] text-textSecondary">{artisan.craftType}</p>
                      </div>
                    </div>
                    <div className={`${index === 0 ? "aspect-video" : "aspect-[4/3]"} overflow-hidden bg-creamBrown`}><img src={landingProductImages[index] ?? landingProductImages[0]} alt={product.title} className="h-full w-full object-cover" /></div>
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="text-xs font-semibold text-black">{product.title}</span>
                      <span className="text-xs font-semibold text-primary">{"\u20B9"}{product.price.toLocaleString("en-IN")}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:col-start-1 lg:max-w-sm">
          <Link href="/auth" className="rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-white shadow-soft transition hover:bg-honeyBrown">Sign Up</Link>
          <Link href="/auth" className="rounded-full border-2 border-honeyBrown px-4 py-3 text-center text-sm font-semibold text-honeyBrown transition hover:bg-white">Login</Link>
        </div>
      </section>

      <section className="bg-white px-4 py-8 md:px-6 lg:px-8">
        <div className="flex flex-col gap-3">
          {howItWorks.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="relative">
                <div className="flex items-center gap-3 rounded-2xl bg-sandBrown p-4 shadow-soft">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white"><Icon className="h-6 w-6" /></span>
                  <h2 className="font-heading text-base font-bold text-black">{step.label}</h2>
                </div>
                {index < howItWorks.length - 1 ? <div className="mx-auto h-5 w-px bg-honeyBrown/60" /> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-creamBrown px-4 py-8 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <article key={offer.label} className="rounded-2xl border border-honeyBrown bg-white p-4 shadow-soft">
                <Icon className="h-7 w-7 text-primary" />
                <h2 className="mt-4 font-heading text-sm font-bold text-black">{offer.label}</h2>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-4 py-8 md:px-6 lg:px-8">
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-1">
          {artisans.map((artisan) => (
            <Link key={artisan.id} href={`/shop/${artisan.id}`} className="w-24 shrink-0 snap-start text-center">
              <AvatarBubble initials={artisan.avatar} size="lg" ring />
              <h2 className="mt-2 truncate font-heading text-sm font-bold text-black">{artisan.name.split(" ")[0]}</h2>
              <p className="truncate text-xs text-textSecondary">{artisan.craftType}</p>
            </Link>
          ))}
          <Link href="/search" className="flex w-20 shrink-0 snap-start items-center justify-center rounded-2xl border border-primary text-sm font-semibold text-primary">See All</Link>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2 bg-creamBrown px-4 py-7 md:px-6 lg:px-8 text-center">
        {[['50+', 'Artisans'], ['200+', 'Products'], ['10+', 'Crafts']].map(([number, label]) => (
          <div key={label} className="rounded-2xl bg-white px-2 py-4 shadow-soft">
            <p className="font-heading text-2xl font-bold text-primary">{number}</p>
            <p className="mt-1 text-xs text-black">{label}</p>
          </div>
        ))}
      </section>

      <footer className="bg-honeyBrown px-4 py-8 md:px-6 lg:px-8 text-creamBrown">
        <div className="flex justify-center">
          <CraftLogo size="md" showText={false} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:col-start-1 lg:max-w-sm">
          <Link href="/auth" className="rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-white shadow-soft transition hover:bg-caramel">Sign Up</Link>
          <Link href="/auth" className="rounded-full border-2 border-creamBrown px-4 py-3 text-center text-sm font-semibold text-creamBrown transition hover:bg-white/10">Login</Link>
        </div>
        <div className="mt-6 flex justify-center gap-5 text-xs font-semibold">
          <Link href="/feed">Feed</Link>
          <Link href="/search">Search</Link>
          <Link href="/orders">Orders</Link>
        </div>
        <p className="mt-5 text-center text-xs">&copy; 2026 Craftlo</p>
      </footer>
    </main>
  );
}
