export type OrganizerRole = "event-organizer";

export type JwtPayloadLike = {
  role?: string;
  app_metadata?: {
    role?: string;
  };
  user_metadata?: {
    role?: string;
  };
  [key: string]: unknown;
};

export type AuthLoginResponse = {
  accessToken: string;
  refreshToken?: string;
  user?: {
    id?: string;
    email?: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    role?: string;
    [key: string]: unknown;
  };
  message?: string;
};

export type AuthMeResponse = {
  id?: string;
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  user_metadata?: {
    display_name?: string;
    full_name?: string;
    organization_name?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};

export type OrganizerSignupPayload = {
  email: string;
  mobileNumber: string;
  password: string;
  displayName?: string;
  organizationName?: string;
};

export type EventCategory = "social" | "workshop" | "performance" | "milonga";
export type EventStatus = "pending" | "approved" | "rejected";

export type CreateEventPayload = {
  title: string;
  date: string;
  endDate?: string;
  time: string;
  endTime?: string;
  location: string;
  description: string;
  price: string;
  category: EventCategory;
  label: string;
  tag?: string;
  classesBeforeSocial?: string;
  photoIdRequired?: boolean;
  parkingAvailability?: string;
  payAtDoor?: boolean;
  doorPrice?: string;
  featured?: boolean;
  imageUrl?: string;
};

export type EventItem = {
  id: number;
  title: string;
  date: string;
  endDate?: string | null;
  time: string;
  endTime?: string | null;
  location: string;
  description: string;
  price: string;
  organizer: string;
  category: EventCategory;
  status: EventStatus;
  organizerUserId?: string;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
  label: string;
  tag?: string;
  featured?: boolean;
  imageUrl?: string;
  classesBeforeSocial?: string | null;
  photoIdRequired?: boolean;
  parkingAvailability?: string | null;
  payAtDoor?: boolean;
  doorPrice?: string | null;
};
