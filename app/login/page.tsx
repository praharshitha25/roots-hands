"use client";

import { FormEvent, useEffect, useState } from "react";
import { Apple, ChevronRight, Eye, EyeOff } from "lucide-react";
import AppShell from "@/components/AppShell";
import CraftLogo from "@/components/CraftLogo";
import { BRAND } from "@/lib/brand";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/context/LanguageContext";
import type { TKey } from "@/lib/i18n";
import ToastNotification from "@/components/ToastNotification";
import { loginTabs, roleOptions } from "@/lib/mockData";
import { getDb, getFirebaseAuth } from "@/lib/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut as firebaseSignOut } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

type AuthTab = "Login" | "Sign Up";
type Role = "Consumer" | "Artisan";

type FieldErrors = Partial<Record<"emailPhone" | "password" | "name" | "confirmPassword" | "shopName", TKey>>;

export default function LoginPage() {
  const { t } = useT();
  const [activeTab, setActiveTab] = useState<AuthTab>("Login");
  const [role, setRole] = useState<Role>("Consumer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState({
    emailPhone: "",
    password: "",
    name: "",
    phone: "",
    confirmPassword: "",
    shopName: "",
  });

  // Landing CTAs link to ?mode=signup&role=artisan|consumer: open Sign Up with that role preselected.
  // Read on mount (not useSearchParams) so the statically rendered /login keeps building without a Suspense boundary.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") !== "signup") return;
    setActiveTab("Sign Up");
    const requestedRole = params.get("role");
    if (requestedRole === "artisan") setRole("Artisan");
    else if (requestedRole === "consumer") setRole("Consumer");
  }, []);

  const validate = (mode: AuthTab) => {
    const nextErrors: FieldErrors = {};

    if (mode === "Login") {
      if (!form.emailPhone.trim()) nextErrors.emailPhone = "Email is required";
      if (!form.password.trim()) nextErrors.password = "Password is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailPhone.trim())) {
        if (form.emailPhone.trim()) nextErrors.emailPhone = "Enter a valid email address";
      }
      if (form.password.trim().length < 6) {
        if (form.password.trim()) nextErrors.password = "Password must be at least 6 characters";
      }
    } else {
      if (!form.name.trim()) nextErrors.name = "Full name is required";
      if (!form.emailPhone.trim()) nextErrors.emailPhone = "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailPhone.trim())) {
        if (form.emailPhone.trim()) nextErrors.emailPhone = "Enter a valid email";
      }
      if (!form.password.trim()) nextErrors.password = "Password is required";
      if (form.password.trim().length < 6) {
        if (form.password.trim()) nextErrors.password = "Password must be at least 6 characters";
      }
      if (!form.confirmPassword.trim()) nextErrors.confirmPassword = "Confirm your password";
      if (form.confirmPassword.trim() && form.confirmPassword.trim() !== form.password.trim()) {
        nextErrors.confirmPassword = "Passwords do not match";
      }
      if (role === "Artisan" && !form.shopName.trim()) nextErrors.shopName = "Shop name is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const socialAuth = () => {
    setToast("Social sign-in is not enabled yet");
  };

  const submitAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isValid = validate(activeTab);
    if (!isValid) {
      return;
    }

    (async () => {
      try {
        if (activeTab === "Login") {
          const userCred = await signInWithEmailAndPassword(getFirebaseAuth(), form.emailPhone.trim(), form.password);
          let snap;
          try {
            snap = await getDoc(doc(getDb(), "users", userCred.user.uid));
          } catch (error) {
            await firebaseSignOut(getFirebaseAuth());
            throw error;
          }
          if (!snap.exists()) {
            await firebaseSignOut(getFirebaseAuth());
            throw new Error(t("Your Firebase account profile is missing. Contact support."));
          }
          // AuthGuard redirects once the profile listener reports the role.
          return;
        }

        const userCred = await createUserWithEmailAndPassword(getFirebaseAuth(), form.emailPhone.trim(), form.password);
        try {
          await setDoc(doc(getDb(), "users", userCred.user.uid), {
            uid: userCred.user.uid,
            name: form.name.trim(),
            email: form.emailPhone.trim(),
            phone: form.phone.trim(),
            ...(role === "Artisan" ? { shopName: form.shopName.trim(), artisanId: userCred.user.uid } : {}),
            role: role === "Artisan" ? "artisan" : "consumer",
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          await firebaseSignOut(getFirebaseAuth());
          throw error;
        }
      } catch (error) {
        setToast(error instanceof Error ? error.message : t("Authentication failed"));
      }
    })();
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <AppShell hideNav>
      <section className="min-h-[calc(100vh-5rem)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mx-auto w-full max-w-xl">
          <div className="rounded-[28px] border border-brand-border bg-white/90 p-4 shadow-soft backdrop-blur sm:p-6 lg:p-7">
            <div className="mb-4 flex justify-end">
              <LanguageSwitcher />
            </div>
            <div className="mb-8 flex justify-center">
              <CraftLogo size="lg" showText={false} />
            </div>
            <h1 className="text-center text-3xl font-bold text-textPrimary">{t("Welcome to {brand}", { brand: BRAND.name })}</h1>
            <p className="mx-auto mt-2 max-w-72 text-center text-sm leading-6 text-textSecondary">
              {t("Bringing artisans and art lovers closer together")}
            </p>

            <div className="mt-8 border-b border-border">
              <div className="grid grid-cols-2">
                {loginTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab as AuthTab);
                      setErrors({});
                    }}
                    className={`cursor-pointer px-4 pb-3 text-sm font-semibold transition ${activeTab === tab ? "border-b-2 border-primary text-primary" : "text-textSecondary"}`}
                  >
                    {t(tab)}
                  </button>
                ))}
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={submitAuth}>
              {activeTab === "Login" ? (
                <>
                  <div>
                    <input
                      value={form.emailPhone}
                      onChange={(event) => updateField("emailPhone", event.target.value)}
                      className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                      placeholder={t("Email")}
                    />
                    {errors.emailPhone ? <p className="mt-1 text-xs text-red-500">{t(errors.emailPhone)}</p> : null}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        value={form.password}
                        onChange={(event) => updateField("password", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder={t("Password")}
                        type={showPassword ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        className="absolute inset-y-0 right-3 flex items-center text-textSecondary"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password ? <p className="mt-1 text-xs text-red-500">{t(errors.password)}</p> : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => setToast("Coming soon")}
                    className="ml-auto block cursor-pointer text-sm font-medium text-primary hover:text-honeyBrown"
                  >
                    {t("Forgot Password?")}
                  </button>
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark"
                  >
                    {t("Login")} <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-3 text-xs text-textSecondary">
                    <span className="h-px flex-1 bg-border" />
                    {t("or continue with")}
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={socialAuth} className="cursor-pointer rounded-md border border-brand-brown py-3 text-sm font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
                      Google
                    </button>
                    <button type="button" onClick={socialAuth} className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-brand-brown py-3 text-sm font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
                      <Apple className="h-4 w-4" /> Apple
                    </button>
                  </div>
                  <p className="text-center text-sm text-textSecondary">
                    {t("Don't have an account?")}{" "}
                    <button type="button" onClick={() => setActiveTab("Sign Up")} className="cursor-pointer font-semibold text-primary hover:text-honeyBrown">
                      {t("Sign Up")}
                    </button>
                  </p>
                </>
              ) : (
                <>
                  <div>
                    <input
                      value={form.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                      placeholder={t("Full Name")}
                    />
                    {errors.name ? <p className="mt-1 text-xs text-red-500">{t(errors.name)}</p> : null}
                  </div>
                  <div>
                    <input
                      value={form.emailPhone}
                      onChange={(event) => updateField("emailPhone", event.target.value)}
                      className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                      placeholder={t("Email")}
                    />
                    {errors.emailPhone ? <p className="mt-1 text-xs text-red-500">{t(errors.emailPhone)}</p> : null}
                  </div>
                  <input
                    value={form.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                    placeholder={t("Phone")}
                    type="tel"
                  />
                  <div>
                    <div className="relative">
                      <input
                        value={form.password}
                        onChange={(event) => updateField("password", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder={t("Password")}
                        type={showPassword ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        className="absolute inset-y-0 right-3 flex items-center text-textSecondary"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password ? <p className="mt-1 text-xs text-red-500">{t(errors.password)}</p> : null}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        value={form.confirmPassword}
                        onChange={(event) => updateField("confirmPassword", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder={t("Confirm Password")}
                        type={showConfirmPassword ? "text" : "password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((current) => !current)}
                        className="absolute inset-y-0 right-3 flex items-center text-textSecondary"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword ? <p className="mt-1 text-xs text-red-500">{t(errors.confirmPassword)}</p> : null}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {roleOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setRole(option as Role)}
                        className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition hover:border-primary hover:bg-primaryLight ${role === option ? "border-primary bg-primaryLight text-primary" : "border-border text-textSecondary"
                          }`}
                      >
                        {t("I'm a {role}", { role: t(option) })}
                      </button>
                    ))}
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${role === "Artisan" ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div>
                      <input
                        value={form.shopName}
                        onChange={(event) => updateField("shopName", event.target.value)}
                        className="mt-1 w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder={t("Shop Name")}
                      />
                      {errors.shopName ? <p className="mt-1 text-xs text-red-500">{t(errors.shopName)}</p> : null}
                    </div>
                  </div>
                  <button type="submit" className="w-full cursor-pointer rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
                    {t("Create Account")}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
      {toast ? <ToastNotification message={toast} onDismiss={() => setToast(null)} /> : null}
    </AppShell>
  );
}
