"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AuthGuard() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, role, loading } = useAuth();

    useEffect(() => {
        if (loading) return;

        const isLoginRoute = pathname === "/login";

        if (!user) {
            if (!isLoginRoute) router.replace("/login");
            return;
        }

        if (isLoginRoute) {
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
