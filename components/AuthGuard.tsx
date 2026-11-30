"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const publicRoutes = ["/", "/login", "/auth", "/signin", "/sigin"];
const authRoutes = ["/login", "/auth", "/signin", "/sigin"];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, role, loading, error } = useAuth();
    const requiresArtisanRole = pathname === "/dashboard" || pathname.startsWith("/artisan/");

    useEffect(() => {
        if (loading || error) return;

        if (!user) {
            if (!publicRoutes.includes(pathname)) router.replace("/auth");
            return;
        }

        if (requiresArtisanRole && role !== "artisan") {
            router.replace("/feed");
            return;
        }

        if (authRoutes.includes(pathname)) {
            router.replace(role === "artisan" ? "/dashboard" : "/feed");
        }
    }, [pathname, router, user, role, loading, error, requiresArtisanRole]);

    if (loading) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-white px-6 text-center" role="alert">
                <p className="font-semibold text-textPrimary">{error}</p>
                <button type="button" onClick={() => window.location.reload()} className="rounded-md bg-primary px-4 py-2 font-semibold text-white">
                    Retry
                </button>
            </div>
        );
    }

    if (
        (!user && !publicRoutes.includes(pathname)) ||
        (user && requiresArtisanRole && role !== "artisan") ||
        (user && authRoutes.includes(pathname))
    ) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
            </div>
        );
    }

    return <>{children}</>;
}
