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
 * Web app API base URL.
 * Set NEXT_PUBLIC_API_BASE_URL in .env.local (dev) and hosting env (production).
 */
export function getApiBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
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
