import "server-only";
import { cache } from "react";
import { developmentEvents } from "../data/event-fixtures";
import { eventCategories, eventRecords } from "../data/events";
import type { EventListing, EventRecord, PublicEvent } from "../data/event-types";
import { clubTimeZone, dayKey, eventDays, eventTiming, isUpcoming, scheduleEnd } from "./event-time";

export const eventRequestTime = cache(() => Date.now());

function readRecords(now: number): readonly EventRecord[] {
  return process.env.NODE_ENV === "development" ? [...eventRecords, ...developmentEvents(now)] : eventRecords;
}

function canPublish(record: EventRecord): boolean {
  return record.visibility === "public"
    && record.publication === "published"
    && record.publishingOverride !== "exclude"
    && (!record.sample || process.env.NODE_ENV === "development")
    && (record.source.kind !== "external-calendar"
      || (record.source.sourceStatus !== "deleted" && record.source.sourceVisibility !== "private"));
}

function httpUrl(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return ["https:", "http:"].includes(new URL(url).protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}

function listing(record: EventRecord): EventListing {
  const { slug, title, categoryId, schedule, location, eligibility, lifecycle, registration, cover, recurring, sample } = record;
  return {
    slug, title, categoryId,
    schedule: { kind: schedule.kind, start: schedule.start, end: schedule.end, timezone: schedule.timezone },
    calendar: { ...eventDays(schedule), time: eventTiming(schedule, clubTimeZone).time },
    endsAtMs: scheduleEnd(schedule),
    location: location && { label: location.label, directionsUrl: httpUrl(location.directionsUrl) },
    eligibility,
    lifecycle: record.source.kind === "external-calendar" && record.source.sourceStatus === "cancelled" ? "cancelled" : lifecycle,
    registration: { status: registration.status, deadline: registration.deadline, hasLink: Boolean(httpUrl(registration.url)) },
    cover: cover && { name: cover.name, alt: cover.alt }, recurring, sample,
  };
}

function publicDetail(record: EventRecord): PublicEvent {
  const { id, summary, description, registration, featured, photos, cost, instructions, organizer, modifiedAt } = record;
  return {
    ...listing(record), id, summary, description, featured, cost, instructions, modifiedAt,
    photos: photos?.map(({ name, alt }) => ({ name, alt })),
    organizer: organizer && { name: organizer.name, email: organizer.email },
    registration: { status: registration.status, url: httpUrl(registration.url), deadline: registration.deadline, capacity: registration.capacity },
  };
}

function orderBySchedule(a: EventRecord, b: EventRecord): number {
  const key = (event: EventRecord) => event.schedule.kind === "all-day"
    ? `${event.schedule.start}T00:00`
    : `${dayKey(event.schedule.start, clubTimeZone)}T${Date.parse(event.schedule.start)}`;
  const left = key(a);
  const right = key(b);
  if (left.slice(0, 10) !== right.slice(0, 10)) return left.localeCompare(right);
  if (a.schedule.kind !== b.schedule.kind) return a.schedule.kind === "all-day" ? -1 : 1;
  return a.schedule.kind === "timed" ? Date.parse(a.schedule.start) - Date.parse(b.schedule.start) : a.title.localeCompare(b.title);
}

export function getPublicEvents(now: number) {
  const records = readRecords(now).filter(canPublish).sort(orderBySchedule);
  const events = records.map(listing);
  const featuredIndex = events.findIndex((event, index) => records[index].featured && isUpcoming(event, now));
  const selectedIndex = featuredIndex === -1 ? events.findIndex((event) => isUpcoming(event, now)) : featuredIndex;
  const featured = records[selectedIndex];
  return { categories: eventCategories, events, featured: featured && publicDetail(featured) };
}

export function getPublicEvent(slug: string, now: number): PublicEvent | undefined {
  const record = readRecords(now).find((event) => event.slug === slug && canPublish(event));
  return record && publicDetail(record);
}

// A future subscription can reuse the public scheduling projection and cannot include development fixtures.
export function getPublicCalendarEvents(now: number): EventListing[] {
  return getPublicEvents(now).events.filter((event) => !event.sample && isUpcoming(event, now));
}
