"use client";

import { useEffect, useRef } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/context/LanguageContext";
import { getDb } from "@/lib/firebase";
import type { Lang } from "@/lib/i18n";

// Which signed-in user this browser's saved language belongs to.
const SYNCED_UID_KEY = "ac-lang-uid";

function readSyncedUid(): string | null {
  try {
    return window.localStorage.getItem(SYNCED_UID_KEY);
  } catch {
    return null;
  }
}

function writeSyncedUid(uid: string) {
  try {
    window.localStorage.setItem(SYNCED_UID_KEY, uid);
  } catch {
    // Storage blocked: the profile language will simply win on every load.
  }
}

/**
 * Keeps the UI language and users/{uid}.language in step (only that field is written; the rules allow it):
 * - First sign-in of this user in this browser: the language saved on the profile wins.
 * - Reloads afterwards: this browser's choice wins and is pushed to the profile (so a write cut off by a
 *   page reload is repaired instead of being overwritten by the older profile value).
 * - While the page is open, a change made on another device (profile snapshot) is applied here.
 */
export default function LanguageSync() {
  const { user, profile, profileStatus } = useAuth();
  const { lang, setLang, ready } = useT();
  const uid = user?.uid ?? null;
  const docLang = profile?.language ?? null;

  const syncedUid = useRef<string | null>(null);
  const lastDocLang = useRef<Lang | null>(null);
  // Language just applied from the profile; until React renders it, don't write the stale local value back.
  const pending = useRef<Lang | null>(null);

  useEffect(() => {
    if (!uid || profileStatus !== "ready" || !ready) return;

    if (syncedUid.current !== uid) {
      // First time we see this user's profile in this page session.
      syncedUid.current = uid;
      lastDocLang.current = docLang;
      if (readSyncedUid() !== uid) {
        writeSyncedUid(uid);
        if (docLang && docLang !== lang) {
          pending.current = docLang;
          setLang(docLang);
        }
      }
      return;
    }

    // Later profile updates: apply a language changed elsewhere.
    if (docLang !== lastDocLang.current) {
      lastDocLang.current = docLang;
      if (docLang && docLang !== lang) {
        pending.current = docLang;
        setLang(docLang);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- react to the stored value, not to local changes
  }, [uid, profileStatus, docLang, ready]);

  // Save local changes (and the browser's choice on reload) to the profile.
  useEffect(() => {
    if (pending.current) {
      if (lang === pending.current) pending.current = null;
      return;
    }
    if (!uid || profileStatus !== "ready" || syncedUid.current !== uid || lang === docLang) return;
    updateDoc(doc(getDb(), "users", uid), { language: lang }).catch(() => {
      // Offline or denied: the choice still lives in localStorage and is pushed on the next load.
    });
  }, [uid, profileStatus, lang, docLang]);

  return null;
}
