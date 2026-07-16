"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut as firebaseSignOut, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type Role = "consumer" | "artisan";

interface AuthProfile {
    name: string;
    email: string;
}

interface AuthContextValue {
    user: User | null;
    profile: AuthProfile | null;
    role: Role | null;
    loading: boolean;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<AuthProfile | null>(null);
    const [role, setRole] = useState<Role | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (u) => {
            setLoading(true);
            setProfile(null);
            if (u) {
                setUser(u);
                try {
                    const ref = doc(db, "users", u.uid);
                    const snap = await getDoc(ref);
                    if (snap.exists()) {
                        const data = snap.data() as { role?: Role; name?: string; email?: string };
                        setProfile({
                            name: typeof data.name === "string" ? data.name : "",
                            email: typeof data.email === "string" ? data.email : u.email ?? "",
                        });
                        setRole(data.role ?? null);
                    } else {
                        setProfile({ name: "", email: u.email ?? "" });
                        setRole(null);
                    }
                } catch (e) {
                    setProfile({ name: "", email: u.email ?? "" });
                    setRole(null);
                }
            } else {
                setUser(null);
                setProfile(null);
                setRole(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signOut = async () => {
        await firebaseSignOut(auth);
    };

    return <AuthContext.Provider value={{ user, profile, role, loading, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
}
