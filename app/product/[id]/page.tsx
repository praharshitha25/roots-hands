"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Camera, Heart, Minus, Plus, Share2, Star, X } from "lucide-react";
import AppShell from "@/components/AppShell";
import ToastNotification from "@/components/ToastNotification";
import AvatarBubble from "@/components/AvatarBubble";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import { artisans } from "@/lib/mockData";
import { useProducts } from "@/lib/productStore";
import { useT } from "@/context/LanguageContext";
import { findArtisan, findProduct } from "@/lib/helpers";

interface ProductRouteParams extends Record<string, string | string[]> {
  id: string;
}

export default function ProductPage() {
  const router = useRouter();
  const params = useParams<ProductRouteParams>();
  const catalog = useProducts();
  const product = useMemo(() => findProduct(catalog, params.id ?? ""), [catalog, params.id]);
  const artisan = product ? findArtisan(artisans, product.artisanId) : null;
  const [slide, setSlide] = useState<number>(0);
  const [heritageOpen, setHeritageOpen] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [showAr, setShowAr] = useState<boolean>(false);
  const [toast, setToast] = useState<string>("");
  const { t } = useT();

  const slides = useMemo(() => product?.images ?? [], [product]);

  if (!product || !artisan) {
    return (
      <AppShell>
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-6 text-center">
          <h1 className="text-xl font-bold text-textPrimary">{t("Product not found")}</h1>
          <button type="button" onClick={() => router.push("/search")} className="cursor-pointer rounded-md bg-brand-brown px-4 py-2 font-semibold text-white transition hover:bg-brand-brown-dark">
            {t("Browse products")}
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background/95 px-4 py-3 backdrop-blur">
        <button type="button" onClick={() => router.back()} className="cursor-pointer rounded-full p-2 transition hover:bg-primaryLight hover:text-primary" aria-label={t("Back")}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <button type="button" className="cursor-pointer rounded-full p-2 transition hover:bg-primaryLight hover:text-primary" aria-label={t("Share")} onClick={() => setToast("Product link ready to share")}>
            <Share2 className="h-5 w-5" />
          </button>
          <button type="button" className="cursor-pointer rounded-full p-2 transition hover:bg-primaryLight hover:text-primary" aria-label={t("Favorite")} onClick={() => setToast("Added to favorites")}>
            <Heart className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-8 lg:p-6 xl:gap-10">
        <section className="lg:sticky lg:top-20 lg:self-start lg:overflow-hidden lg:rounded-md lg:border lg:border-border">
          <PlaceholderMedia label={product.title} ratio="square" tone="clay" src={slides[slide]} />
          {product.reelUrl ? (
            <div className="mt-3 overflow-hidden rounded-md border border-border bg-black">
              <video controls muted playsInline loop preload="metadata" poster={product.reelPoster ?? product.images[0]} className="w-full" src={product.reelUrl} />
            </div>
          ) : null}
          <div className="mt-3 flex justify-center gap-2">
            {slides.map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => setSlide(index)}
                className={`h-2 cursor-pointer rounded-full transition hover:bg-primary ${slide === index ? "w-6 bg-primary" : "w-2 bg-border"}`}
                aria-label={t("Show image {n}", { n: index + 1 })}
              />
            ))}
          </div>
        </section>

        <section className="space-y-5 px-4 py-5 lg:px-0 lg:py-0">
          <div>
            <h1 className="text-2xl font-bold leading-tight text-textPrimary">{product.title}</h1>
            <p className="mt-2 text-3xl font-bold text-primary">{"\u20B9"}{product.price.toLocaleString("en-IN")}</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-textSecondary">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span>{product.rating.toFixed(1)} {"\u2022"} {t("{count} reviews", { count: product.reviewCount })}</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-md bg-surface p-3">
            <div className="flex min-w-0 items-center gap-3">
              <AvatarBubble initials={artisan.avatar} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-textPrimary">{artisan.name}</p>
                <p className="truncate text-xs text-textSecondary">{artisan.city}, {artisan.state}</p>
              </div>
            </div>
            <button type="button" onClick={() => router.push(`/shop/${artisan.id}`)} className="shrink-0 cursor-pointer rounded-md border border-brand-brown px-3 py-2 text-xs font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
              {t("Visit Shop")}
            </button>
          </div>

          <div className="rounded-md border border-border">
            <button type="button" onClick={() => setHeritageOpen((current) => !current)} className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left font-bold transition hover:bg-primaryLight">
              {t("Heritage Story")}
              <span className="text-primary">{heritageOpen ? "-" : "+"}</span>
            </button>
            {heritageOpen ? <p className="px-4 pb-4 text-sm leading-6 text-textSecondary">{product.heritage_info}</p> : null}
          </div>

          <div className="flex flex-wrap gap-2">
            {product.materials.map((material) => (
              <span key={material} className="rounded-full bg-surface px-3 py-2 text-xs font-semibold text-textSecondary">
                {material}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="font-semibold text-textPrimary">{t("Quantity")}</span>
            <div className="flex items-center overflow-hidden rounded-md border border-border">
              <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="cursor-pointer p-3 transition hover:bg-primaryLight" aria-label={t("Decrease quantity")}>
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-bold">{quantity}</span>
              <button type="button" onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))} className="cursor-pointer p-3 transition hover:bg-primaryLight" aria-label={t("Increase quantity")}>
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button type="button" onClick={() => setShowAr(true)} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown px-4 py-3 font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
            <Camera className="h-5 w-5" /> {t("See It in Your Space (AR)")}
          </button>
        </section>
      </div>

      <div className="h-44 lg:h-48" />

      <div className="fixed bottom-28 left-1/2 z-30 grid w-[calc(100%-1rem)] max-w-[430px] -translate-x-1/2 grid-cols-2 gap-3 rounded-xl border border-border bg-background p-4 shadow-soft lg:bottom-32 lg:max-w-[760px]">
        <button type="button" onClick={() => setToast(quantity > 1 ? t("{count} items added to cart", { count: quantity }) : t("1 item added to cart"))} className="cursor-pointer rounded-md border border-brand-brown px-4 py-3 font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
          {t("Add to Cart")}
        </button>
        <button type="button" onClick={() => router.push("/checkout")} className="cursor-pointer rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
          {t("Buy Now")}
        </button>
      </div>

      {showAr ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5">
          <div className="w-full max-w-sm rounded-lg bg-background p-5 text-center shadow-soft">
            <button type="button" onClick={() => setShowAr(false)} className="ml-auto block cursor-pointer rounded-full p-2 transition hover:bg-primaryLight hover:text-primary" aria-label={t("Close AR modal")}>
              <X className="h-5 w-5" />
            </button>
            <Camera className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-3 text-lg font-bold text-textPrimary">{t("AR feature")}</h2>
            <p className="mt-2 text-sm text-textSecondary">{t("Point your camera at a flat surface.")}</p>
          </div>
        </div>
      ) : null}
      {toast ? <ToastNotification message={toast} type="success" onDismiss={() => setToast("")} /> : null}
    </AppShell>
  );
}



