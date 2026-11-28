import type { ClubPhoto } from "./club";

export type EventCategory = { id: string; name: string; description: string };
export type EventSchedule = {
  timezone: string;
} & (
  | { kind: "timed"; start: string; end: string }
  // Civil dates. The end date is exclusive, as it is in iCalendar.
  | { kind: "all-day"; start: string; end: string }
);
export type EventLocation = { label: string; directionsUrl?: string };
export type Eligibility = "everyone" | "sait-students" | "members" | "invitation";
export type EventLifecycle = "scheduled" | "postponed" | "cancelled" | "completed";
export type Registration = {
  status: "not-required" | "not-yet-open" | "open" | "closed" | "full";
  url?: string;
  deadline?: string;
  capacity?: number;
};

export type ExternalEventIdentity = {
  provider: "google";
  calendarId: string;
  eventId: string;
  recurringEventId?: string;
  // Preserve the provider's original occurrence key when an instance is moved.
  originalOccurrence?: string;
};

export function externalEventKey(identity: ExternalEventIdentity): string {
  const { provider, calendarId, eventId, recurringEventId, originalOccurrence } = identity;
  return JSON.stringify(recurringEventId && originalOccurrence
    ? [provider, calendarId, "occurrence", recurringEventId, originalOccurrence]
    : [provider, calendarId, "event", eventId]);
}

type CalendarEventFields = {
  title: string;
  description: string;
  schedule: EventSchedule;
  location?: EventLocation;
};

type EventSource =
  | { kind: "manual" }
  | {
      kind: "external-calendar";
      identity: ExternalEventIdentity;
      syncStatus: "pending" | "synced" | "error";
      sourceStatus: "active" | "cancelled" | "deleted";
      sourceVisibility: "public" | "private" | "unknown";
      lastSyncedAt?: string;
      externalModifiedAt?: string;
      automaticPublicationEligible: boolean;
      calendarFields?: CalendarEventFields;
      websiteOverrides?: Partial<CalendarEventFields>;
    };

export type CalendarConnection = {
  id: string;
  provider: ExternalEventIdentity["provider"];
  externalCalendarId: string;
  syncEnabled: boolean;
  automaticPublicationEligible: boolean;
  lastSuccessfulSyncAt?: string;
};

export type CalendarIntegrationSettings = {
  publishingMode: "manual" | "automatic";
  syncEnabled: boolean;
  calendars: CalendarConnection[];
  syncHistory: { calendarId: string; startedAt: string; finishedAt?: string; result: "running" | "success" | "error"; message?: string }[];
};

export type EventListing = {
  slug: string;
  title: string;
  categoryId?: string;
  schedule: EventSchedule;
  location?: EventLocation;
  eligibility: Eligibility;
  lifecycle: EventLifecycle;
  registration: Pick<Registration, "status" | "deadline"> & { hasLink: boolean };
  cover?: ClubPhoto;
  recurring?: boolean;
  sample?: boolean;
  calendar: { first: string; last: string; time: string };
  endsAtMs: number;
};

export type PublicEvent = Omit<EventListing, "registration"> & {
  id: string;
  summary: string;
  description: string;
  registration: Registration;
  featured?: boolean;
  photos?: ClubPhoto[];
  cost?: string;
  instructions?: string[];
  organizer?: { name: string; email?: string };
  modifiedAt: string;
};

export type EventRecord = Omit<PublicEvent, "calendar" | "endsAtMs"> & {
  visibility: "public" | "private";
  publication: "draft" | "published" | "unpublished" | "archived";
  publishingOverride?: "include" | "exclude";
  source: EventSource;
  associations?: { communityImpactIds?: string[]; clubLifeIds?: string[] };
  createdAt: string;
  publishedAt?: string;
  archivedAt?: string;
};
