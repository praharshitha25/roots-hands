"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut as firebaseSignOut, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { clearAuthSession } from "@/lib/auth";

type Role = "consumer" | "artisan";

interface AuthProfile {
    name: string;
    email: string;
}

interface AuthContextValue {
    user: User | null;
    profile: AuthProfile | null;
    role: Role | null;
    myArtisanId: string | null;
    loading: boolean;
    error: string | null;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<AuthProfile | null>(null);
    const [role, setRole] = useState<Role | null>(null);
    const [myArtisanId, setMyArtisanId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        clearAuthSession();

        const unsubscribe = onAuthStateChanged(auth, async (u) => {
            setLoading(true);
            setError(null);
            setProfile(null);
            if (u) {
                setUser(u);
                try {
                    const ref = doc(db, "users", u.uid);
                    const snap = await getDoc(ref);
                    if (snap.exists()) {
                        const data = snap.data() as { role?: Role; name?: string; email?: string; linkedArtisanId?: string; artisanId?: string };
                        // linkedArtisanId bridges to mock artisans (e.g. "a1") until products move to Firestore.
                        setMyArtisanId(data.linkedArtisanId || data.artisanId || u.uid);
                        setProfile({
                            name: typeof data.name === "string" ? data.name : "",
                            email: typeof data.email === "string" ? data.email : u.email ?? "",
                        });
                        setRole(data.role === "artisan" || data.role === "consumer" ? data.role : null);
                    } else {
                        setProfile({ name: "", email: u.email ?? "" });
                        setRole(null);
                    }
                } catch {
                    setRole(null);
                    setError("Unable to load your Firebase profile. Check your connection and Firestore permissions.");
                }
            } else {
                setUser(null);
                setProfile(null);
                setRole(null);
                setMyArtisanId(null);
            }
            setLoading(false);
        }, () => {
            setUser(null);
            setProfile(null);
            setRole(null);
            setError("Unable to check your Firebase sign-in state. Refresh the page and try again.");
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signOut = async () => {
        try {
            await firebaseSignOut(auth);
        } finally {
            clearAuthSession();
        }
    };

    return <AuthContext.Provider value={{ user, profile, role, myArtisanId, loading, error, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
}
