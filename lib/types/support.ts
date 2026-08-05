export const SUPPORT_TOPICS = [
  { id: "account", label: "Account & login" },
  { id: "profile", label: "Profile, matching & discovery" },
  { id: "safety", label: "Safety & reporting" },
  { id: "billing", label: "Subscription & billing" },
  { id: "dance", label: "Dance styles, radius & preferences" },
  { id: "other", label: "Feedback or other" },
] as const;

export type SupportTopicId = (typeof SUPPORT_TOPICS)[number]["id"];

export interface CreateSupportTicketPayload {
  name: string;
  email: string;
  topic: SupportTopicId;
  subject: string;
  message: string;
  source?: "web" | "ios" | "android";
}

export interface CreateSupportTicketResponse {
  ticketNumber: string;
  status: string;
  message: string;
}

export interface SupportTicketStatus {
  ticketNumber: string;
  status: string;
  topic: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
}

export const SUPPORT_STATUS_LABELS: Record<string, string> = {
  open: "Open",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};
