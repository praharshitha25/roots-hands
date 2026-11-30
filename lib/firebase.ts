import { getApps, getApp, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import type { TKey } from "@/lib/i18n";

// Each process.env.NEXT_PUBLIC_* must be written out literally so Next.js inlines it.
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const requiredEnv = {
    apiKey: "NEXT_PUBLIC_FIREBASE_API_KEY",
    authDomain: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    projectId: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    messagingSenderId: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    appId: "NEXT_PUBLIC_FIREBASE_APP_ID",
} as const;

const missingEnv = (Object.keys(requiredEnv) as (keyof typeof requiredEnv)[])
    .filter((key) => !firebaseConfig[key])
    .map((key) => requiredEnv[key]);

export const firebaseConfigError = missingEnv.length > 0 ? `Firebase is not configured. Missing: ${missingEnv.join(", ")}` : null;

// Lazy so importing this module never throws (build/prerender works without env vars).
function getFirebaseApp() {
    if (firebaseConfigError) throw new Error(firebaseConfigError);
    return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

export const getFirebaseAuth = () => getAuth(getFirebaseApp());
export const getDb = () => getFirestore(getFirebaseApp());

export function getFirestoreErrorMessage(error: unknown, fallback: TKey = "Something went wrong loading your profile."): TKey {
    console.error(error);
    const code = (error as { code?: string } | null)?.code ?? "";
    if (code.endsWith("permission-denied")) return "Database permissions blocked this request. The Firestore rules need updating.";
    if (code.endsWith("unavailable")) return "Can't reach the database. Check your internet connection.";
    if (code.endsWith("not-found")) return "Firestore database not found for this Firebase project.";
    return fallback;
}
