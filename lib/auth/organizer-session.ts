import type { JwtPayloadLike, OrganizerRole } from "@/lib/types/organizer";

const ORGANIZER_TOKEN_KEY = "kichacha_organizer_access_token";
const REQUIRED_ROLE: OrganizerRole = "event-organizer";

function decodeBase64Url(value: string): string {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  return atob(padded);
}

export function parseJwtPayload(token: string): JwtPayloadLike | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const decoded = decodeBase64Url(parts[1]);
    return JSON.parse(decoded) as JwtPayloadLike;
  } catch {
    return null;
  }
}

export function getRoleFromClaims(payload: JwtPayloadLike | null): string | null {
  if (!payload) return null;
  const appMetaRole =
    payload.app_metadata && typeof payload.app_metadata.role === "string"
      ? payload.app_metadata.role
      : null;
  const userMetaRole =
    payload.user_metadata && typeof payload.user_metadata.role === "string"
      ? payload.user_metadata.role
      : null;
  const directRole = typeof payload.role === "string" ? payload.role : null;

  return appMetaRole ?? userMetaRole ?? directRole;
}

export function isTokenExpired(token: string): boolean {
  const claims = parseJwtPayload(token);
  if (!claims || typeof claims.exp !== "number") return true;
  const nowSeconds = Math.floor(Date.now() / 1000);
  return nowSeconds >= claims.exp;
}

export function isOrganizerRole(role: string | null): boolean {
  return role === REQUIRED_ROLE;
}

export function saveOrganizerSession(accessToken: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ORGANIZER_TOKEN_KEY, accessToken);
}

export function getOrganizerToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ORGANIZER_TOKEN_KEY);
}

export function clearOrganizerSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ORGANIZER_TOKEN_KEY);
}

export function hasValidOrganizerRole(token: string | null): boolean {
  if (!token) return false;
  if (isTokenExpired(token)) {
    clearOrganizerSession();
    return false;
  }
  const claims = parseJwtPayload(token);
  const role = getRoleFromClaims(claims);
  return isOrganizerRole(role);
}
