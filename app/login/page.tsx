"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Apple, ChevronRight, Eye, EyeOff } from "lucide-react";
import AppShell from "@/components/AppShell";
import CraftLogo from "@/components/CraftLogo";
import ToastNotification from "@/components/ToastNotification";
import { loginTabs, roleOptions } from "@/lib/mockData";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

type AuthTab = "Login" | "Sign Up";
type Role = "Consumer" | "Artisan";

type FieldErrors = Partial<Record<"emailPhone" | "password" | "name" | "confirmPassword" | "shopName", string>>;

export default function LoginPage() {
  const router = useRouter();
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
    confirmPassword: "",
    shopName: "",
  });

  const loginLabel = useMemo(() => (role === "Artisan" ? "/dashboard" : "/feed"), [role]);

  const validate = (mode: AuthTab) => {
    const nextErrors: FieldErrors = {};

    if (mode === "Login") {
      if (!form.emailPhone.trim()) nextErrors.emailPhone = "Email or phone is required";
      if (!form.password.trim()) nextErrors.password = "Password is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailPhone.trim()) && !/^\+?\d{7,15}$/.test(form.emailPhone.trim())) {
        if (form.emailPhone.trim()) nextErrors.emailPhone = "Enter a valid email or phone number";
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
          // Sign in existing user
          const userCred = await signInWithEmailAndPassword(auth, form.emailPhone.trim(), form.password);
          const uid = userCred.user.uid;
          const snap = await getDoc(doc(db, "users", uid));
          const roleFromDb = snap.exists() ? (snap.data() as any).role : null;
          router.push(roleFromDb === "artisan" ? "/dashboard" : "/feed");
        } else {
          // Create new user
          const userCred = await createUserWithEmailAndPassword(auth, form.emailPhone.trim(), form.password);
          const uid = userCred.user.uid;
          await setDoc(doc(db, "users", uid), {
            uid,
            name: form.name.trim(),
            email: form.emailPhone.trim(),
            role: role === "Artisan" ? "artisan" : "consumer",
            createdAt: serverTimestamp(),
          });
          router.push(role === "Artisan" ? "/dashboard" : "/feed");
        }
      } catch (err: any) {
        setToast(err?.message ?? "Authentication failed");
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
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="rounded-[28px] border border-white/70 bg-gradient-to-br from-honeyBrown via-caramel to-sandBrown p-6 text-white shadow-[0_20px_60px_rgba(168,112,62,0.22)] sm:p-8 lg:min-h-[620px] lg:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              Handpicked artisan marketplace
            </div>
            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">Discover handcrafted stories that feel personal.</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-creamBrown sm:text-base">
              Shop unique handmade creations, meet trusted makers, and build a collection that feels rooted in culture and craft.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur">
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="mt-1 text-sm text-creamBrown">Average artisan rating</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/15 p-4 backdrop-blur">
                <p className="text-2xl font-bold">500+</p>
                <p className="mt-1 text-sm text-creamBrown">Crafts ready to discover</p>
              </div>
            </div>
            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm leading-7 text-creamBrown backdrop-blur">
              <p className="font-semibold text-white">Why people love Artisan Connect</p>
              <p className="mt-2">Transparent stories, secure checkout, and a seamless experience for both buyers and artisans.</p>
            </div>
          </div>
          <div className="rounded-[28px] border border-brand-border bg-white/90 p-4 shadow-soft backdrop-blur sm:p-6 lg:p-7">
            <div className="mb-8 flex justify-center">
              <CraftLogo size="lg" showText={false} />
            </div>
            <h1 className="text-center text-3xl font-bold text-textPrimary">Welcome!</h1>
            <p className="mx-auto mt-2 max-w-72 text-center text-sm leading-6 text-textSecondary">
              Bringing artisans and art lovers closer together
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
                    {tab}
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
                      placeholder="Email or Phone"
                    />
                    {errors.emailPhone ? <p className="mt-1 text-xs text-red-500">{errors.emailPhone}</p> : null}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        value={form.password}
                        onChange={(event) => updateField("password", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder="Password"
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
                    {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password}</p> : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => setToast("Coming soon")}
                    className="ml-auto block cursor-pointer text-sm font-medium text-primary hover:text-honeyBrown"
                  >
                    Forgot Password?
                  </button>
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark"
                  >
                    Login <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-3 text-xs text-textSecondary">
                    <span className="h-px flex-1 bg-border" />
                    or continue with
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
                    Don&apos;t have an account?{" "}
                    <button type="button" onClick={() => setActiveTab("Sign Up")} className="cursor-pointer font-semibold text-primary hover:text-honeyBrown">
                      Sign Up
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
                      placeholder="Full Name"
                    />
                    {errors.name ? <p className="mt-1 text-xs text-red-500">{errors.name}</p> : null}
                  </div>
                  <div>
                    <input
                      value={form.emailPhone}
                      onChange={(event) => updateField("emailPhone", event.target.value)}
                      className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                      placeholder="Email"
                    />
                    {errors.emailPhone ? <p className="mt-1 text-xs text-red-500">{errors.emailPhone}</p> : null}
                  </div>
                  <input className="w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary" placeholder="Phone" />
                  <div>
                    <div className="relative">
                      <input
                        value={form.password}
                        onChange={(event) => updateField("password", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder="Password"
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
                    {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password}</p> : null}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        value={form.confirmPassword}
                        onChange={(event) => updateField("confirmPassword", event.target.value)}
                        className="w-full rounded-md border border-border px-4 py-3 pr-12 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder="Confirm Password"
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
                    {errors.confirmPassword ? <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p> : null}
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
                        I&apos;m a {option}
                      </button>
                    ))}
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${role === "Artisan" ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div>
                      <input
                        value={form.shopName}
                        onChange={(event) => updateField("shopName", event.target.value)}
                        className="mt-1 w-full rounded-md border border-border px-4 py-3 text-sm outline-none transition hover:border-primary focus:border-primary"
                        placeholder="Shop Name"
                      />
                      {errors.shopName ? <p className="mt-1 text-xs text-red-500">{errors.shopName}</p> : null}
                    </div>
                  </div>
                  <button type="submit" className="w-full cursor-pointer rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
                    Create Account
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


