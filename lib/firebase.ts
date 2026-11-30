import { getApps, getApp, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const requiredConfigKeys = [
    "apiKey",
    "authDomain",
    "projectId",
    "storageBucket",
    "messagingSenderId",
    "appId",
] as const;
const missingConfigKeys = requiredConfigKeys.filter((key) => !firebaseConfig[key]);

if (missingConfigKeys.length > 0) {
    throw new Error(`Missing Firebase configuration: ${missingConfigKeys.join(", ")}`);
}

const app = getApps().some((existingApp) => existingApp.name === "[DEFAULT]")
    ? getApp()
    : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

export function getFirestoreErrorMessage(error: unknown, fallback = "Something went wrong loading your profile.") {
    console.error(error);
    const code = (error as { code?: string } | null)?.code ?? "";
    if (code.endsWith("permission-denied")) return "Database permissions blocked this request. The Firestore rules need updating.";
    if (code.endsWith("unavailable")) return "Can't reach the database. Check your internet connection.";
    if (code.endsWith("not-found")) return "Firestore database not found for this Firebase project.";
    return fallback;
}
