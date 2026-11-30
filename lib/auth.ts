export type AuthRole = "consumer" | "artisan";

export interface MockAuthSession {
  isLoggedIn: true;
  role: AuthRole;
  name: string;
  email: string;
}

export const AUTH_STORAGE_KEY = "artisan-connect-auth";

export function getAuthSession(): MockAuthSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<MockAuthSession>;
    if (parsed.isLoggedIn === true && (parsed.role === "consumer" || parsed.role === "artisan")) {
      return {
        isLoggedIn: true,
        role: parsed.role,
        name: typeof parsed.name === "string" ? parsed.name : "Artisan Connect User",
        email: typeof parsed.email === "string" ? parsed.email : "",
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function saveAuthSession(session: MockAuthSession): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  window.localStorage.setItem("artisan-connect-role", session.role);
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  window.localStorage.removeItem("artisan-connect-role");
  window.localStorage.removeItem("artisan-connect-users");
}

export function getAuthRedirect(role: AuthRole): "/feed" | "/dashboard" {
  return role === "artisan" ? "/dashboard" : "/feed";
}
