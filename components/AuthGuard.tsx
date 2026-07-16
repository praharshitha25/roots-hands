"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const publicRoutes = ["/", "/login", "/auth", "/signin", "/sigin"];
const authRoutes = ["/login", "/auth", "/signin", "/sigin"];

export default function AuthGuard() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, role, loading } = useAuth();

    useEffect(() => {
        if (loading) return;

        if (!user) {
            if (!publicRoutes.includes(pathname)) router.replace("/auth");
            return;
        }

        if (authRoutes.includes(pathname)) {
            router.replace(role === "artisan" ? "/dashboard" : "/feed");
        }
    }, [pathname, router, user, role, loading]);

    if (loading) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
            </div>
        );
    }

    return null;
}
