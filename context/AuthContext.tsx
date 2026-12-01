"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut as firebaseSignOut, User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { firebaseConfigError, getDb, getFirebaseAuth, getFirestoreErrorMessage } from "@/lib/firebase";
import { clearAuthSession } from "@/lib/auth";
import { isLang, type Lang, type TKey } from "@/lib/i18n";

type Role = "consumer" | "artisan";
type ProfileStatus = "loading" | "ready" | "missing" | "error";

interface AuthProfile {
    name: string;
    email: string;
    /** UI language saved on users/{uid}, if any. */
    language: Lang | null;
}

interface AuthContextValue {
    user: User | null;
    profile: AuthProfile | null;
    role: Role | null;
    myArtisanId: string | null;
    profileStatus: ProfileStatus;
    loading: boolean;
    error: string | null;
    signOut: () => Promise<void>;
}

// Signup writes users/{uid} just after the auth user exists, so give the doc a moment to appear.
const PROFILE_WAIT_MS = 5000;

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    if (firebaseConfigError) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white px-6 text-center" role="alert">
                <p className="font-semibold text-textPrimary">{firebaseConfigError}</p>
            </div>
        );
    }
    return <FirebaseAuthProvider>{children}</FirebaseAuthProvider>;
}

function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [authReady, setAuthReady] = useState(false);
    const [profile, setProfile] = useState<AuthProfile | null>(null);
    const [role, setRole] = useState<Role | null>(null);
    const [myArtisanId, setMyArtisanId] = useState<string | null>(null);
    const [profileStatus, setProfileStatus] = useState<ProfileStatus>("loading");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        clearAuthSession();
        return onAuthStateChanged(getFirebaseAuth(), (u) => {
            setUser(u);
            // Same batch as setUser, so no render sees a signed-in user with a stale "missing" status.
            setProfileStatus(u ? "loading" : "missing");
            setAuthReady(true);
        }, () => {
            setUser(null);
            setError("Unable to check your Firebase sign-in state. Refresh the page and try again." satisfies TKey);
            setAuthReady(true);
        });
    }, []);

    const uid = user?.uid;
    const email = user?.email ?? "";

    useEffect(() => {
        setProfile(null);
        setRole(null);
        setMyArtisanId(null);
        setError(null);
        if (!uid) {
            setProfileStatus("missing");
            return;
        }

        setProfileStatus("loading");
        const timer = window.setTimeout(() => setProfileStatus((current) => (current === "loading" ? "missing" : current)), PROFILE_WAIT_MS);
        const unsubscribe = onSnapshot(doc(getDb(), "users", uid), (snap) => {
            if (!snap.exists()) return;
            window.clearTimeout(timer);
            const data = snap.data() as { role?: Role; name?: string; email?: string; linkedArtisanId?: string; artisanId?: string; language?: unknown };
            setProfile({
                name: typeof data.name === "string" ? data.name : "",
                email: typeof data.email === "string" ? data.email : email,
                language: isLang(data.language) ? data.language : null,
            });
            setRole(data.role === "artisan" || data.role === "consumer" ? data.role : null);
            // linkedArtisanId bridges to mock artisans (e.g. "a1") until products move to Firestore.
            setMyArtisanId(data.linkedArtisanId || data.artisanId || uid);
            setError(null);
            setProfileStatus("ready");
        }, (profileError) => {
            window.clearTimeout(timer);
            setError(getFirestoreErrorMessage(profileError));
            setProfileStatus("error");
        });

        return () => {
            window.clearTimeout(timer);
            unsubscribe();
        };
    }, [uid, email]);

    const loading = !authReady || (!!user && profileStatus === "loading");

    const signOut = async () => {
        try {
            await firebaseSignOut(getFirebaseAuth());
        } finally {
            clearAuthSession();
        }
    };

    return (
        <AuthContext.Provider value={{ user, profile, role, myArtisanId, profileStatus, loading, error, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
}
