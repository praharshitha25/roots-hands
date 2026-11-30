"use client";
import { useState } from "react";
import { ChevronRight, HelpCircle, LogOut, Mail, Settings, ShieldCheck, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import ProductCard from "@/components/ProductCard";
import ToastNotification from "@/components/ToastNotification";
import { artisans, consumerReviews, products, profileTabs } from "@/lib/mockData";
import { findArtisan } from "@/lib/helpers";
import { useAuth } from "@/context/AuthContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

const settingsRows = [
    { label: "Settings", icon: Settings },
    { label: "Help & Support", icon: HelpCircle },
    { label: "Privacy Policy", icon: ShieldCheck },
] as const;

export default function ProfilePage() {
    const router = useRouter();
    const [tab, setTab] = useState("Favorites");
    const [toast, setToast] = useState("");
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const { user, profile, signOut } = useAuth();
    const { t } = useT();
    const profileName = profile?.name.trim() ?? "";
    const profileEmail = profile?.email ?? user?.email ?? "";

    const handleLogout = async () => {
        try {
            await signOut();
            router.push("/login");
        } catch {
            setToast("Could not sign out. Please try again.");
        }
    };

    return (
        <AppShell>
            <header className="p-5 text-center">
                <div className="flex justify-center">
                    <div className="scale-125">
                        <AvatarBubble initials={getInitials(profileName)} size="lg" ring />
                    </div>
                </div>
                <h1 className="mt-5 text-2xl font-bold">{profileName}</h1>
                <p className="mt-1 flex items-center justify-center gap-1 text-sm text-textSecondary">
                    <Mail className="h-4 w-4" />
                    {profileEmail}
                </p>
                <div className="mt-5 grid grid-cols-3 border-y border-border py-4">
                    <Stat value="5" label="Orders" />
                    <Stat value="12" label="Favorites" />
                    <Stat value="24" label="Following" />
                </div>
                <button type="button" onClick={() => setToast("Profile editor opened")} className="mt-4 w-full cursor-pointer rounded-md border border-brand-brown py-2.5 font-semibold text-brand-brown hover:bg-brand-brown hover:text-white">
                    {t("Edit Profile")}
                </button>
            </header>

            <div className="grid grid-cols-2 border-b border-border">
                {profileTabs.map((item) => (
                    <button key={item} onClick={() => setTab(item)} className={`cursor-pointer border-b-2 py-3 font-semibold hover:text-primary ${tab === item ? "border-primary text-primary" : "border-transparent text-textSecondary"}`}>
                        {t(item)}
                    </button>
                ))}
            </div>

            {tab === "Favorites" ? (
                <section className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5 lg:p-6">
                    {products.slice(0, 4).map((product) => {
                        const artisan = findArtisan(artisans, product.artisanId);
                        return artisan ? <ProductCard key={product.id} product={product} artisan={artisan} /> : null;
                    })}
                </section>
            ) : (
                <section className="space-y-3 p-4">
                    {consumerReviews.map((review) => (
                        <article key={review.id} className="rounded-md border border-brand-border bg-white p-4">
                            <div className="flex justify-between gap-2">
                                <h2 className="font-bold">{review.productName}</h2>
                                <span className="flex shrink-0 items-center gap-1 text-sm">
                                    <Star className="h-4 w-4 fill-warning text-warning" />
                                    {review.rating}
                                </span>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-textSecondary">{review.comment}</p>
                            <p className="mt-2 text-xs text-textSecondary">{review.createdAt}</p>
                        </article>
                    ))}
                </section>
            )}

            <section className="mt-6 border-t border-border bg-surface/70 px-4 py-5">
                <div className="rounded-xl border border-brand-border bg-white p-2">
                    <div className="flex items-center justify-between border-b border-border px-3 py-3">
                        <span className="text-sm font-semibold text-textPrimary">{t("Language")}</span>
                        <LanguageSwitcher />
                    </div>
                    {settingsRows.map((row) => {
                        const Icon = row.icon;
                        return (
                            <button key={row.label} type="button" onClick={() => setToast("Coming soon")} className="flex w-full items-center justify-between border-b border-border px-3 py-3 text-left last:border-0 hover:bg-primaryLight">
                                <span className="flex items-center gap-3">
                                    <Icon className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-semibold text-textPrimary">{t(row.label)}</span>
                                </span>
                                <ChevronRight className="h-4 w-4 text-textSecondary" />
                            </button>
                        );
                    })}
                    <button type="button" onClick={() => setShowLogoutConfirm(true)} className="flex w-full items-center justify-between px-3 py-3 text-left text-red-500 hover:bg-red-50">
                        <span className="flex items-center gap-3">
                            <LogOut className="h-4 w-4" />
                            <span className="text-sm font-semibold">{t("Log Out")}</span>
                        </span>
                    </button>
                </div>
            </section>

            {showLogoutConfirm ? (
                <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 px-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-soft">
                        <h2 className="text-lg font-bold text-textPrimary">{t("Log out?")}</h2>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">{t("Are you sure you want to log out?")}</p>
                        <div className="mt-5 flex gap-3">
                            <button type="button" onClick={() => setShowLogoutConfirm(false)} className="flex-1 rounded-md border border-brand-brown px-4 py-2.5 font-semibold text-brand-brown hover:bg-brand-brown hover:text-white">
                                {t("Cancel")}
                            </button>
                            <button type="button" onClick={handleLogout} className="flex-1 rounded-md bg-red-500 px-4 py-2.5 font-semibold text-white">
                                {t("Log Out")}
                            </button>
                        </div>
                    </div>
                </div>
            ) : null}

            {toast ? <ToastNotification message={toast} onDismiss={() => setToast("")} /> : null}
        </AppShell>
    );
}

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("");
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





