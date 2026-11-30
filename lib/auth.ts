// Role comes only from Firestore users/{uid}. This just wipes keys left by the old localStorage auth.
export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("artisan-connect-auth");
  window.localStorage.removeItem("artisan-connect-role");
  window.localStorage.removeItem("artisan-connect-users");
}
