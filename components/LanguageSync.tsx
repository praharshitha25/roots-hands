"use client";

import { useEffect, useRef } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/context/LanguageContext";
import { getDb } from "@/lib/firebase";

/**
 * Keeps the UI language and users/{uid}.language in step:
 * - on sign-in (or a change from another device) the saved language wins;
 * - a change made here is written back - only the `language` field, which the rules allow.
 */
export default function LanguageSync() {
  const { user, profile, profileStatus } = useAuth();
  const { lang, setLang, ready } = useT();
  const uid = user?.uid ?? null;
  const docLang = profile?.language ?? null;
  const syncedUid = useRef<string | null>(null);
  // Language we just applied from the profile; until React renders it, don't write the stale local value back.
  const pending = useRef<string | null>(null);

  // Apply the language stored on the profile.
  useEffect(() => {
    if (!uid || profileStatus !== "ready" || !ready) return;
    if (docLang) {
      pending.current = docLang;
      setLang(docLang);
    }
    syncedUid.current = uid;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to the stored value, not to local changes
  }, [uid, profileStatus, docLang, ready]);

  // Save local changes to the profile.
  useEffect(() => {
    if (pending.current) {
      if (lang === pending.current) pending.current = null;
      return;
    }
    if (!uid || profileStatus !== "ready" || syncedUid.current !== uid || lang === docLang) return;
    updateDoc(doc(getDb(), "users", uid), { language: lang }).catch(() => {
      // Offline or denied: the choice still lives in localStorage.
    });
  }, [uid, profileStatus, lang, docLang]);

  return null;
}
