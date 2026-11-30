"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/context/LanguageContext";

const publicRoutes = ["/", "/login", "/auth", "/signin", "/sigin"];
const authRoutes = ["/login", "/auth", "/signin", "/sigin"];

const spinner = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
    </div>
);

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, role, loading, error, profileStatus, signOut } = useAuth();
    const { t, tx } = useT();
    const isPublic = publicRoutes.includes(pathname);
    const requiresArtisanRole = pathname === "/dashboard" || pathname.startsWith("/artisan/");

    // Only redirect once the profile (and so the role) is known.
    let target: string | null = null;
    if (!loading) {
        if (!user) target = isPublic ? null : "/auth";
        else if (profileStatus !== "ready") target = null;
        else if (requiresArtisanRole && role !== "artisan") target = "/feed";
        else if (authRoutes.includes(pathname)) target = role === "artisan" ? "/dashboard" : "/feed";
    }

    useEffect(() => {
        if (target) router.replace(target);
    }, [router, target]);

    // Public pages stay mounted (the login form keeps its state and toasts) with the spinner on top.
    if (isPublic) {
        return (
            <>
                {children}
                {loading || target ? spinner : null}
            </>
        );
    }

    if (loading || target) return spinner;

    if (profileStatus === "error" || profileStatus === "missing") {
        return (
            <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-white px-6 text-center" role="alert">
                <p className="font-semibold text-textPrimary">{error ? tx(error) : t("Your account profile is missing. Contact support.")}</p>
                <div className="flex gap-3">
                    <button type="button" onClick={() => window.location.reload()} className="rounded-md bg-primary px-4 py-2 font-semibold text-white">
                        {t("Retry")}
                    </button>
                    <button
                        type="button"
                        onClick={async () => {
                            await signOut();
                            router.replace("/auth");
                        }}
                        className="rounded-md border border-primary px-4 py-2 font-semibold text-primary"
                    >
                        {t("Sign out")}
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
