"use client";
import { useState } from "react";
import { Bell, Building2, ChevronRight, CreditCard, KeyRound, LogOut, MapPin, Palette, Store } from "lucide-react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import AvatarBubble from "@/components/AvatarBubble";
import ToastNotification from "@/components/ToastNotification";
import { artisans, products } from "@/lib/mockData";
import { useAuth } from "@/context/AuthContext";
import { hasDemoData } from "@/lib/demo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";

const artisanSettings = [
    { id: "shop", label: "Shop Information", icon: Store },
    { id: "bank", label: "Bank Details", icon: CreditCard },
    { id: "location", label: "Pickup Address", icon: MapPin },
    { id: "palette", label: "Storefront Customization", icon: Palette },
    { id: "notification", label: "Notification Settings", icon: Bell },
    { id: "password", label: "Change Password", icon: KeyRound },
] as const;

export default function ArtisanProfilePage() {
    const router = useRouter();
    const [toast, setToast] = useState("");
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const { profile, signOut, user } = useAuth();
    const { t } = useT();
    const profileName = profile?.name.trim() ?? "";
    const artisan = artisans[0];

    const handleLogout = async () => {
        try {
            await signOut();
            router.push("/login");
        } catch {
            setToast("Could not sign out. Please try again.");
        }
    };

    return (
        <AppShell role="artisan">
            <header className="border-b border-border p-4">
                <h1 className="text-xl font-bold">{t("Artisan Profile")}</h1>
            </header>
            <section className="p-4">
                <article className="rounded-md border border-brand-border bg-white p-4">
                    <div className="flex items-center gap-3">
                        <AvatarBubble initials={getInitials(profileName)} size="lg" ring />
                        <div>
                            <h2 className="text-lg font-bold">{artisan.shopName}</h2>
                            {profileName ? <p className="text-sm font-semibold text-textPrimary">{profileName}</p> : null}
                            <p className="text-sm text-textSecondary">{artisan.craftType} {"\u2022"} {artisan.city}</p>
                        </div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 border-t border-border pt-4 text-center">
                        <Stat value={hasDemoData(user) ? products.filter((product) => product.artisanId === artisan.id).length.toString() : "0"} label="Products" />
                        <Stat value={artisan.followers.toLocaleString("en-IN")} label="Followers" />
                        <Stat value="98%" label="Positive" />
                    </div>
                    <button onClick={() => router.push(`/shop/${artisan.id}`)} className="mt-4 w-full cursor-pointer rounded-md bg-brand-brown py-2.5 font-semibold text-white hover:bg-brand-brown-dark">
                        {t("View Shop")}
                    </button>
                </article>

                <div className="mt-5 overflow-hidden rounded-md border border-border">
                    <div className="flex items-center gap-3 border-b border-border p-4">
                        <span className="flex-1 text-sm font-semibold">{t("Language")}</span>
                        <LanguageSwitcher />
                    </div>
                    {artisanSettings.map((setting) => {
                        const Icon = setting.icon ?? Building2;
                        return (
                            <button key={setting.id} onClick={() => setToast("Coming soon")} className="flex w-full cursor-pointer items-center gap-3 border-b border-border p-4 text-left last:border-0 hover:bg-primaryLight">
                                <Icon className="h-5 w-5 text-primary" />
                                <span className="flex-1 text-sm font-semibold">{t(setting.label)}</span>
                                <ChevronRight className="h-4 w-4 text-textSecondary" />
                            </button>
                        );
                    })}
                </div>

                <section className="mt-6 border-t border-border bg-surface/70 px-4 py-5">
                    <div className="rounded-xl border border-brand-border bg-white p-2">
                        <button type="button" onClick={() => setShowLogoutConfirm(true)} className="flex w-full items-center justify-between px-3 py-3 text-left text-red-500 hover:bg-red-50">
                            <span className="flex items-center gap-3">
                                <LogOut className="h-4 w-4" />
                                <span className="text-sm font-semibold">{t("Log Out")}</span>
                            </span>
                        </button>
                    </div>
                </section>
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
            <p className="text-[10px] text-textSecondary">{t(label)}</p>
        </div>
    );
}




