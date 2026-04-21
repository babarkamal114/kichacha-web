import {
  getRoleFromClaims,
  parseJwtPayload,
  isTokenExpired,
} from "@/lib/auth/organizer-session";

const ADMIN_TOKEN_KEY = "kichacha_admin_access_token";
const ADMIN_ROLE = "admin";

export function saveAdminSession(accessToken: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ADMIN_TOKEN_KEY, accessToken);
}

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export function hasValidAdminRole(token: string | null): boolean {
  if (!token) return false;
  if (isTokenExpired(token)) {
    clearAdminSession();
    return false;
  }
  const claims = parseJwtPayload(token);
  const role = getRoleFromClaims(claims);
  return role === ADMIN_ROLE;
}
