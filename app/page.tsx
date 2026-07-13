"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
    const router = useRouter();

    const { user, role, loading } = useAuth();

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.replace("/login");
            return;
        }
        router.replace(role === "artisan" ? "/dashboard" : "/feed");
    }, [router, user, role, loading]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.16),_transparent_45%),linear-gradient(135deg,_#f5f3ff_0%,_#f9fafb_100%)] px-4">
            <div className="w-full max-w-sm rounded-[28px] border border-white/70 bg-white/80 p-8 text-center shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primaryLight text-primary">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primaryLight border-t-primary" />
                </div>
                <h1 className="mt-4 text-xl font-bold text-textPrimary">Craftlo</h1>
                <p className="mt-2 text-sm leading-6 text-textSecondary">Preparing your artisan marketplace experience…</p>
            </div>
        </main>
    );
}

