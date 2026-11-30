"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeftRight, ArrowUp, Bell, Heart, MessageCircle, MoreHorizontal, Play, Plus, Send, ShoppingBag } from "lucide-react";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import CraftLogo from "@/components/CraftLogo";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import { artisans, feedTabs, posts, products, workshops, type Post, type Product } from "@/lib/mockData";
import { findArtisan, findProduct } from "@/lib/helpers";
import { useT } from "@/context/LanguageContext";

export default function FeedPage() {
  const router = useRouter();
  const { t } = useT();
  const [activeTab, setActiveTab] = useState<string>("For You");
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [expandedPosts, setExpandedPosts] = useState<string[]>([]);
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);
  const visiblePosts = useMemo(() => posts.slice(0, 4), []);

  const toggleListItem = (list: string[], id: string): string[] => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

  return (
    <AppShell>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <CraftLogo size="sm" />
        <div className="flex items-center gap-3">
          <button type="button" className="cursor-pointer rounded-full p-2 text-textPrimary transition hover:bg-primaryLight hover:text-primary" aria-label={t("Notifications")} onClick={() => router.push("/chat")}>
            <Bell className="h-5 w-5" />
          </button>
          <AvatarBubble initials="AR" size="sm" />
        </div>
      </header>

      <section className="border-b border-border px-4 py-4">
        <div className="mb-3 flex items-center justify-end gap-1 text-xs font-semibold text-honeyBrown">
          <ArrowLeftRight className="h-4 w-4" /> {t("Swipe stories sideways")}
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto">
          <button type="button" onClick={() => setActiveTab("Following")} className="w-16 shrink-0 cursor-pointer text-center transition hover:opacity-80">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primaryLight text-primary">
              <Plus className="h-6 w-6" />
            </div>
            <span className="mt-1 block truncate text-xs text-textPrimary">{t("Your Story")}</span>
          </button>
          {artisans.slice(0, 5).map((artisan) => (
            <button key={artisan.id} type="button" onClick={() => router.push(`/shop/${artisan.id}`)} className="w-16 shrink-0 cursor-pointer text-center transition hover:opacity-80">
              <AvatarBubble initials={artisan.avatar} size="lg" ring />
              <span className="mt-1 block truncate text-xs text-textPrimary">{artisan.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="no-scrollbar sticky top-[65px] z-20 flex gap-6 overflow-x-auto border-b border-border bg-background px-4">
        {feedTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 cursor-pointer border-b-2 px-1 py-3 text-sm font-semibold transition hover:text-primary ${
              activeTab === tab ? "border-primary text-primary" : "border-transparent text-textSecondary"
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      {activeTab === "Workshops" ? (
        <section className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 xl:grid-cols-4 lg:gap-5 lg:p-6">
          {workshops.map((workshop) => {
            const seatsLeft = workshop.totalSeats - workshop.bookedSeats;
            return (
              <article key={workshop.id} className="overflow-hidden rounded-md border border-brand-border bg-white">
                <PlaceholderMedia label={workshop.title} ratio="wide" tone="green" src={workshop.image} />
                <div className="space-y-2 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="line-clamp-2 text-sm font-bold text-textPrimary">{workshop.title}</h3>
                    <span className="shrink-0 rounded-full bg-brand-terracotta px-2 py-1 text-[10px] font-semibold text-white">{t("{count} left", { count: seatsLeft })}</span>
                  </div>
                  <p className="text-xs text-textSecondary">{workshop.date} {"\u2022"} {workshop.time}</p>
                  <p className="text-sm font-bold text-primary">{"\u20B9"}{workshop.price.toLocaleString("en-IN")}</p>
                  <button type="button" onClick={() => router.push("/checkout")} className="w-full cursor-pointer rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white transition hover:bg-honeyBrown">
                    {t("Book Seat")}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="mx-auto max-w-3xl space-y-5 py-4 lg:px-6">
          {visiblePosts.map((post) => {
            const artisan = findArtisan(artisans, post.artisanId);
            if (!artisan) {
              return null;
            }
            return (
              <PostCard
                key={post.id}
                post={post}
                artisanName={artisan.name}
                artisanAvatar={artisan.avatar}
                liked={likedPosts.includes(post.id)}
                expanded={expandedPosts.includes(post.id)}
                onLike={() => setLikedPosts((current) => toggleListItem(current, post.id))}
                onExpand={() => setExpandedPosts((current) => toggleListItem(current, post.id))}
                onShop={() => {
                  const firstProductId = post.taggedProducts[0] ?? "";
                  setSheetProduct(findProduct(products, firstProductId));
                }}
              />
            );
          })}
        </section>
      )}

      {sheetProduct ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40">
          <button type="button" className="absolute inset-0 cursor-pointer" aria-label={t("Close product sheet")} onClick={() => setSheetProduct(null)} />
          <div className="relative w-full max-w-[430px] rounded-t-lg bg-background p-4 shadow-soft lg:max-w-xl lg:rounded-lg">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
            <div className="flex gap-3">
              <button type="button" onClick={() => router.push(`/product/${sheetProduct.id}`)} className="h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-md text-left">
                <PlaceholderMedia label={sheetProduct.title} ratio="square" tone="clay" src={sheetProduct.images[0]} />
              </button>
              <div className="min-w-0 flex-1">
                <button type="button" onClick={() => router.push(`/product/${sheetProduct.id}`)} className="text-left text-base font-bold text-textPrimary hover:text-primary">{sheetProduct.title}</button>
                <p className="mt-1 text-lg font-bold text-primary">{"\u20B9"}{sheetProduct.price.toLocaleString("en-IN")}</p>
                <button type="button" onClick={() => router.push("/checkout")} className="mt-3 w-full cursor-pointer rounded-md bg-brand-brown px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-brown-dark">
                  {t("Buy Now")}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}

interface PostCardProps {
  post: Post;
  artisanName: string;
  artisanAvatar: string;
  liked: boolean;
  expanded: boolean;
  onLike: () => void;
  onExpand: () => void;
  onShop: () => void;
}

function PostCard({ post, artisanName, artisanAvatar, liked, expanded, onLike, onExpand, onShop }: PostCardProps) {
  const { t } = useT();
  const displayLikes = liked ? post.likes + 1 : post.likes;

  return (
    <article className="rounded-md border border-brand-border bg-white">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <AvatarBubble initials={artisanAvatar} size="sm" />
          <div>
            <h2 className="text-sm font-bold text-textPrimary">{artisanName}</h2>
            <p className="text-xs text-textSecondary">{t("{time} ago", { time: post.createdAt })}</p>
          </div>
        </div>
        <button type="button" className="cursor-pointer rounded-full p-2 transition hover:bg-primaryLight hover:text-primary" aria-label={t("More")} onClick={onExpand}>
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>
      <div className="relative">
        <PlaceholderMedia label={post.mediaType === "reel" ? t("Craft Reel") : t("Handmade Craft")} ratio="video" tone="amber" src={post.thumbnail} />
        {post.mediaType === "reel" ? (
          <>
          <div className="absolute right-3 top-3 flex flex-col items-center gap-1 rounded-full bg-white/85 px-2 py-2 text-primary shadow-sm">
            <ArrowUp className="h-4 w-4" />
            <span className="text-[10px] font-bold leading-none">{t("Swipe")}</span>
            <ArrowDown className="h-4 w-4" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-primary">
              <Play className="h-7 w-7 fill-primary" />
            </div>
          </div>
          </>
        ) : null}
      </div>
      <div className="space-y-3 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button type="button" onClick={onLike} className="flex cursor-pointer items-center gap-1 text-sm font-semibold transition hover:text-primary">
              <Heart className={`h-6 w-6 ${liked ? "fill-primary text-primary" : ""}`} />
              {displayLikes.toLocaleString("en-IN")}
            </button>
            <button type="button" onClick={onExpand} className="flex cursor-pointer items-center gap-1 text-sm font-semibold transition hover:text-primary">
              <MessageCircle className="h-6 w-6" />
              {post.comments}
            </button>
            <button type="button" onClick={onShop} className="cursor-pointer transition hover:text-primary" aria-label={t("Share")}>
              <Send className="h-6 w-6" />
            </button>
          </div>
          {post.taggedProducts.length > 0 ? (
            <button type="button" onClick={onShop} className="flex cursor-pointer items-center gap-1 rounded-full bg-brand-terracotta px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-terracotta">
              <ShoppingBag className="h-3.5 w-3.5" /> {t("Tap to shop")}
            </button>
          ) : null}
        </div>
        <p className={`text-sm leading-6 text-textPrimary ${expanded ? "" : "line-clamp-2"}`}>{post.caption}</p>
        <button type="button" onClick={onExpand} className="cursor-pointer text-xs font-semibold text-textSecondary transition hover:text-primary">
          {expanded ? t("less") : t("more")}
        </button>
      </div>
    </article>
  );
}





