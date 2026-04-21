import type {
  AuthLoginResponse,
  AuthMeResponse,
  CreateEventPayload,
  EventStatus,
  EventItem,
  OrganizerSignupPayload,
} from "@/lib/types/organizer";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

function normalizeBaseUrl(baseUrl: string): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed.replace(/\/+$/, "");
  }
  return `https://${trimmed.replace(/\/+$/, "")}`;
}

function resolveApiUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const normalizedBaseUrl = normalizeBaseUrl(API_BASE_URL);
  if (!normalizedBaseUrl) {
    throw new Error("Missing NEXT_PUBLIC_API_BASE_URL");
  }
  return `${normalizedBaseUrl}${cleanPath}`;
}

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(resolveApiUrl(path), {
    ...options,
    headers,
    cache: "no-store",
  });

  const responseBody = await response.text();
  const parsed = responseBody ? (JSON.parse(responseBody) as Record<string, unknown>) : null;

  if (!response.ok) {
    const message =
      (parsed?.message as string | undefined) ??
      (parsed?.error as string | undefined) ??
      "Request failed";
    throw new Error(message);
  }

  return (parsed as T) ?? ({} as T);
}

export async function loginOrganizer(
  username: string,
  password: string
): Promise<AuthLoginResponse> {
  return apiRequest<AuthLoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function signupOrganizerAccount(
  payload: OrganizerSignupPayload
): Promise<Record<string, unknown>> {
  return apiRequest<Record<string, unknown>>("/auth/signup/organizer", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchMe(token: string): Promise<AuthMeResponse> {
  return apiRequest<AuthMeResponse>("/auth/me", { method: "GET" }, token);
}

export async function createEvent(
  payload: CreateEventPayload,
  token: string
): Promise<EventItem> {
  return apiRequest<EventItem>("/events", {
    method: "POST",
    body: JSON.stringify(payload),
  }, token);
}

export async function listEvents(token: string): Promise<EventItem[]> {
  return apiRequest<EventItem[]>("/events", { method: "GET" }, token);
}

export async function listMyOrganizerEvents(token: string): Promise<EventItem[]> {
  return apiRequest<EventItem[]>("/events/mine", { method: "GET" }, token);
}

export async function reviewEventStatus(
  eventId: number,
  status: Extract<EventStatus, "approved" | "rejected">,
  token: string,
  rejectionReason?: string
): Promise<EventItem> {
  return apiRequest<EventItem>(
    `/events/${eventId}/review`,
    {
      method: "PATCH",
      body: JSON.stringify({
        status,
        rejectionReason: status === "rejected" ? rejectionReason : undefined,
      }),
    },
    token
  );
}

export async function adminUpdateEvent(
  eventId: number,
  updates: Partial<Pick<EventItem, "title" | "date" | "time" | "location" | "description" | "price" | "category" | "label" | "tag" | "featured">>,
  token: string
): Promise<EventItem> {
  return apiRequest<EventItem>(
    `/events/${eventId}/update`,
    { method: "PATCH", body: JSON.stringify(updates) },
    token
  );
}

export async function uploadEventImage(
  file: File,
  token: string
): Promise<{ url: string; path: string }> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(resolveApiUrl("/events/upload-image"), {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
    cache: "no-store",
  });

  const parsed = await response.json();
  if (!response.ok) {
    throw new Error(parsed?.message ?? "Image upload failed");
  }

  return parsed.data as { url: string; path: string };
}

export async function deleteAccount(
  token: string
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    "/auth/account",
    { method: "DELETE" },
    token
  );
}
