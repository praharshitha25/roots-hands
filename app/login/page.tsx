"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Apple, ChevronRight } from "lucide-react";
import AppShell from "@/components/AppShell";
import CraftLogo from "@/components/CraftLogo";
import { loginTabs, roleOptions } from "@/lib/mockData";

type AuthTab = "Login" | "Sign Up";
type Role = "Consumer" | "Artisan";

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AuthTab>("Login");
  const [role, setRole] = useState<Role>("Consumer");

  const submitAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.localStorage.setItem("craftlo-role", role.toLowerCase());
    router.push(role === "Artisan" ? "/dashboard" : "/feed");
  };

  return (
    <AppShell hideNav>
      <section className="min-h-[calc(100vh-5rem)] px-5 py-8">
        <div className="mb-8 flex justify-center">
          <CraftLogo size="lg" showText={false} />
        </div>
        <h1 className="text-center text-3xl font-bold text-textPrimary">Welcome!</h1>
        <p className="mx-auto mt-2 max-w-72 text-center text-sm leading-6 text-textSecondary">
          Bringing artisans and art lovers closer together
        </p>

        <div className="mt-8 grid grid-cols-2 rounded-md bg-surface p-1">
          {loginTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab as AuthTab)}
              className={`cursor-pointer rounded-md px-4 py-2 text-sm font-semibold transition hover:bg-primaryLight ${
                activeTab === tab ? "bg-background text-primary shadow-sm" : "text-textSecondary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <form className="mt-6 space-y-4" onSubmit={submitAuth}>
          {activeTab === "Login" ? (
            <>
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Email or Phone" />
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Password" type="password" />
              <button type="button" className="ml-auto block cursor-pointer text-sm font-medium text-primary hover:text-violet-800">
                Forgot Password?
              </button>
              <button type="submit" className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-white transition hover:bg-violet-700">
                Login <ChevronRight className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-3 text-xs text-textSecondary">
                <span className="h-px flex-1 bg-border" />
                or continue with
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="cursor-pointer rounded-md border border-border py-3 text-sm font-semibold transition hover:border-primary hover:bg-primaryLight">
                  Google
                </button>
                <button type="button" className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-border py-3 text-sm font-semibold transition hover:border-primary hover:bg-primaryLight">
                  <Apple className="h-4 w-4" /> Apple
                </button>
              </div>
              <p className="text-center text-sm text-textSecondary">
                Don&apos;t have an account?{" "}
                <button type="button" onClick={() => setActiveTab("Sign Up")} className="cursor-pointer font-semibold text-primary hover:text-violet-800">
                  Sign Up
                </button>
              </p>
            </>
          ) : (
            <>
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Full Name" />
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Email" />
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Phone" />
              <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Password" type="password" />
              <div className="grid grid-cols-2 gap-2">
                {roleOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRole(option as Role)}
                    className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition hover:border-primary hover:bg-primaryLight ${
                      role === option ? "border-primary bg-primaryLight text-primary" : "border-border text-textSecondary"
                    }`}
                  >
                    I&apos;m a {option}
                  </button>
                ))}
              </div>
              <div className={`overflow-hidden transition-all duration-300 ${role === "Artisan" ? "max-h-20 opacity-100" : "max-h-0 opacity-0"}`}>
                <input className="mt-1 w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Shop Name" />
              </div>
              <button type="submit" className="w-full cursor-pointer rounded-md bg-primary px-4 py-3 font-semibold text-white transition hover:bg-violet-700">
                Create Account
              </button>
            </>
          )}
        </form>
      </section>
    </AppShell>
  );
}



