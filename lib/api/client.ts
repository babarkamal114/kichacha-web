import type {
  AuthLoginResponse,
  AuthMeResponse,
  CreateEventPayload,
  EventStatus,
  EventItem,
  OrganizerSignupPayload,
} from "@/lib/types/organizer";
import type {
  CreateSupportTicketPayload,
  CreateSupportTicketResponse,
  SupportTicketStatus,
} from "@/lib/types/support";
import { getBackendApiBaseUrl } from "@/lib/config/api";

function resolveApiUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${getBackendApiBaseUrl()}${cleanPath}`;
}

async function parseResponseBody(responseBody: string): Promise<Record<string, unknown> | null> {
  if (!responseBody) return null;
  try {
    return JSON.parse(responseBody) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Same-origin requests — avoids browser CORS to Railway. */
async function webApiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  const response = await fetch(cleanPath, {
    ...options,
    headers,
    cache: "no-store",
  });

  const responseBody = await response.text();
  const parsed = await parseResponseBody(responseBody);

  if (!response.ok) {
    const message =
      (parsed?.message as string | undefined) ??
      (parsed?.error as string | undefined) ??
      `Request failed (${response.status})`;
    throw new Error(message);
  }

  return (parsed as T) ?? ({} as T);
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
  const parsed = await parseResponseBody(responseBody);

  if (!response.ok) {
    const message =
      (parsed?.message as string | undefined) ??
      (parsed?.error as string | undefined) ??
      `Request failed (${response.status})`;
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

export async function createSupportTicket(
  payload: CreateSupportTicketPayload
): Promise<CreateSupportTicketResponse> {
  return webApiRequest<CreateSupportTicketResponse>("/api/support/tickets", {
    method: "POST",
    body: JSON.stringify({ ...payload, source: payload.source ?? "web" }),
  });
}

export async function getSupportTicketStatus(
  ticketNumber: string,
  email: string
): Promise<SupportTicketStatus> {
  const params = new URLSearchParams({ email });
  return webApiRequest<SupportTicketStatus>(
    `/api/support/tickets/${encodeURIComponent(ticketNumber.trim())}?${params.toString()}`,
    { method: "GET" }
  );
}
