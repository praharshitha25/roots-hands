"use client";
import { useMemo, useState } from "react";
import { BadgeCheck, MapPin, MessageCircle, MoreHorizontal, Share2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import ProductCard from "@/components/ProductCard";
import ToastNotification from "@/components/ToastNotification";
import WorkshopCard from "@/components/WorkshopCard";
import { artisans, posts, storefrontTabs, workshops } from "@/lib/mockData";
import { useProducts } from "@/lib/productStore";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

interface Params extends Record<string, string | string[]> {
    id: string;
}

export default function ShopPage() {
    const router = useRouter();
    const params = useParams<Params>();
    const artisan = artisans.find((item) => item.id === params.id) ?? artisans[0];
    const [tab, setTab] = useState("Posts");
    const [following, setFollowing] = useState(false);
    const [toast, setToast] = useState("");
    const [sortBy, setSortBy] = useState("Popularity");
    const { t } = useT();
    const catalog = useProducts();
    const shopPosts = posts.filter((post) => post.artisanId === artisan.id);
    const shopWorkshops = workshops.filter((workshop) => workshop.artisanId === artisan.id);

    const shopProducts = useMemo(() => {
        const publishedProducts = catalog.filter((product) => product.artisanId === artisan.id && product.isPublished !== false);

        switch (sortBy) {
            case "Price: Low to High":
                return [...publishedProducts].sort((a, b) => a.price - b.price);
            case "Price: High to Low":
                return [...publishedProducts].sort((a, b) => b.price - a.price);
            case "Newest":
                return [...publishedProducts].sort((a, b) => b.reviewCount - a.reviewCount);
            default:
                return [...publishedProducts].sort((a, b) => b.rating - a.rating);
        }
    }, [artisan.id, catalog, sortBy]);

    return (
        <AppShell>
            <div className="relative">
                <PlaceholderMedia label={`${artisan.shopName} \u2022 ${artisan.craftType}`} ratio="wide" tone="clay" src={workshops.find((item) => item.artisanId === artisan.id)?.image ?? artisan.avatar} />
                <div className="absolute -bottom-8 left-4 rounded-full border-4 border-white">
                    <AvatarBubble initials={artisan.avatar} size="lg" />
                </div>
            </div>

            <section className="px-4 pb-4 pt-12">
                <div className="flex justify-between gap-3">
                    <div>
                        <h1 className="flex items-center gap-1 text-xl font-bold">
                            {artisan.name}
                            {artisan.isVerified ? <BadgeCheck className="h-5 w-5 fill-primary text-white" /> : null}
                        </h1>
                        <p className="text-sm text-textSecondary">{artisan.craftType} {"\u2022"} {artisan.city}</p>
                    </div>
                    <div className="flex gap-1">
                        <button onClick={() => setToast("Shop link ready to share")} className="cursor-pointer rounded-full p-2 hover:bg-primaryLight hover:text-primary">
                            <Share2 className="h-5 w-5" />
                        </button>
                        <button onClick={() => setToast("More shop actions coming soon")} className="cursor-pointer rounded-full p-2 hover:bg-primaryLight hover:text-primary">
                            <MoreHorizontal className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-3 text-center">
                    <Stat value={artisan.posts.toString()} label="Posts" />
                    <Stat value={artisan.followers.toLocaleString("en-IN")} label="Followers" />
                    <Stat value={artisan.following.toString()} label="Following" />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <button onClick={() => setFollowing((value) => !value)} className={`cursor-pointer rounded-md py-2.5 font-semibold transition ${following ? "border border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-white" : "bg-brand-brown text-white hover:bg-brand-brown-dark"}`}>
                        {following ? t("Following") : t("Follow")}
                    </button>
                    <button onClick={() => setToast("Coming soon")} className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown font-semibold text-brand-brown hover:bg-brand-brown hover:text-white">
                        <MessageCircle className="h-4 w-4" />
                        {t("Message")}
                    </button>
                </div>
            </section>

            <div className="no-scrollbar flex overflow-x-auto border-y border-border px-2">
                {storefrontTabs.map((item) => (
                    <button key={item} onClick={() => setTab(item)} className={`flex-1 cursor-pointer border-b-2 px-3 py-3 text-sm font-semibold hover:text-primary ${tab === item ? "border-primary text-primary" : "border-transparent text-textSecondary"}`}>
                        {t(item)}
                    </button>
                ))}
            </div>

            {tab === "Posts" ? (
                <section className="grid grid-cols-3 gap-1 p-1 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 lg:gap-2 lg:p-4">
                    {(shopPosts.length ? shopPosts : posts.slice(0, 6)).map((post, index) => (
                        <PlaceholderMedia key={`${post.id}-${index}`} label={post.mediaType === "reel" ? t("Craft Reel") : t("Handmade Craft")} ratio="square" tone={index % 2 ? "amber" : "rose"} src={post.thumbnail} />
                    ))}
                </section>
            ) : null}

            {tab === "Products" ? (
                <section className="p-4 lg:p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-textPrimary">{t("Full catalog")}</p>
                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="rounded-md border border-border bg-white px-3 py-2 text-sm outline-none">
                            <option value="Popularity">{t("Popularity")}</option>
                            <option value="Price: Low to High">{t("Price: Low to High")}</option>
                            <option value="Price: High to Low">{t("Price: High to Low")}</option>
                            <option value="Newest">{t("Newest")}</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 lg:gap-5">
                        {shopProducts.map((product) => (
                            <ProductCard key={product.id} product={product} artisan={artisan} onQuickAdd={() => setToast("Added to cart")} />
                        ))}
                    </div>
                </section>
            ) : null}

            {tab === "Workshops" ? (
                <section className="space-y-3 p-4">
                    {shopWorkshops.length ? (
                        shopWorkshops.map((workshop) => <WorkshopCard key={workshop.id} workshop={workshop} onAction={() => router.push("/checkout")} />)
                    ) : (
                        <p className="py-10 text-center text-sm text-textSecondary">{t("No upcoming workshops.")}</p>
                    )}
                </section>
            ) : null}

            {tab === "About" ? (
                <section className="space-y-4 p-4 text-sm leading-6 text-textSecondary">
                    <p>{artisan.bio}</p>
                    <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        {artisan.city}, {artisan.state}
                    </p>
                    <p>{t("Member since March 2022")}</p>
                </section>
            ) : null}

            {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
        </AppShell>
    );
}

function Stat({ value, label }: { value: string; label: TKey }) {
    const { t } = useT();
    return (
        <div>
            <p className="font-bold">{value}</p>
            <p className="text-xs text-textSecondary">{t(label)}</p>
        </div>
    );
}






