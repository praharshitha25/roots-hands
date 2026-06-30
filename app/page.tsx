"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export default function HomePage(){const router=useRouter();useEffect(()=>{const role=window.localStorage.getItem("craftlo-role");router.replace(role==="artisan"?"/dashboard":role==="consumer"?"/feed":"/login")},[router]);return <main className="flex min-h-screen items-center justify-center bg-surface"><div className="h-10 w-10 animate-spin rounded-full border-4 border-primaryLight border-t-primary"/></main>}

