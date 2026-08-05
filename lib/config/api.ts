/** Deployed Nest API on Railway — keep in sync with Frontend/app/config/api.ts */
export const PRODUCTION_API_URL =
  "https://kichacha-backend-production.up.railway.app";

export function normalizeApiBaseUrl(baseUrl: string): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed.replace(/\/+$/, "");
  }
  return `https://${trimmed.replace(/\/+$/, "")}`;
}

/**
 * Backend API base URL (Railway). Used by Next.js API route proxies and organizer client calls.
 */
export function getBackendApiBaseUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    process.env.API_BASE_URL?.trim();
  if (fromEnv) {
    return normalizeApiBaseUrl(fromEnv);
  }
  if (process.env.NODE_ENV === "production") {
    return PRODUCTION_API_URL;
  }
  throw new Error(
    "Missing NEXT_PUBLIC_API_BASE_URL. Copy .env.example to .env.local and set your Railway API URL."
  );
}

/** @deprecated Use getBackendApiBaseUrl */
export function getApiBaseUrl(): string {
  return getBackendApiBaseUrl();
}
