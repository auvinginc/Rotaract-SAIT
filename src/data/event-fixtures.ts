import { rubricUrl } from "./club";
import { clubTimeZone, dayKey, shiftDay, shiftMonth } from "../lib/event-time";
import type { EventRecord, EventSchedule } from "./event-types";

function evening(day: string, hour: number): string {
  // The fixture hours are in the afternoon or evening, away from DST transitions.
  const offset = new Intl.DateTimeFormat("en-CA", { timeZone: clubTimeZone, timeZoneName: "longOffset" })
    .formatToParts(new Date(`${day}T18:00:00Z`))
    .find(({ type }) => type === "timeZoneName")?.value.slice(3);
  return new Date(`${day}T${String(hour).padStart(2, "0")}:00:00${offset}`).toISOString();
}

export function developmentEvents(now: number): EventRecord[] {
  const today = dayKey(now);
  const firstDay = shiftDay(today, 1);
  const nextMonth = `${shiftMonth(today.slice(0, 7), 1)}-12`;
  const stamp = new Date(now).toISOString();
  const timed = (day: string, hour = 17): EventSchedule =>
    ({ kind: "timed", start: evening(day, hour), end: evening(day, hour + 2), timezone: clubTimeZone });

  const fixture = (slug: string, title: string, categoryId: string, schedule: EventSchedule, fields: Partial<EventRecord> = {}): EventRecord => ({
    id: slug,
    slug,
    title,
    categoryId,
    schedule,
    summary: "A sample opportunity to see how this type of event appears on the website.",
    description: "This is a development example for reviewing the event experience. There is no scheduled club activity associated with this listing.",
    location: { label: "Example venue, Calgary" },
    eligibility: "everyone",
    lifecycle: "scheduled",
    registration: { status: "not-required" },
    visibility: "public",
    publication: "published",
    sample: true,
    source: { kind: "manual" },
    createdAt: stamp,
    modifiedAt: stamp,
    ...fields,
  });

  const volunteer = (number: number, day: string) => fixture(
    `sample-warehouse-shift-${number}`, "Food bank warehouse shift", "volunteering", timed(day), {
      featured: number === 1,
      recurring: true,
      eligibility: "members",
      summary: "A sample hands-on warehouse shift where volunteers work together to prepare food orders.",
      registration: { status: "not-yet-open" },
      instructions: ["The attendance and venue information here is illustrative."],
      source: { kind: "external-calendar", identity: {
        provider: "google", calendarId: "demo-calendar", eventId: `demo-shift-${number}`,
        recurringEventId: "demo-shift", originalOccurrence: day,
      }, syncStatus: "pending", sourceStatus: "active", sourceVisibility: "public", automaticPublicationEligible: false },
    },
  );

  return [
    volunteer(1, firstDay),
    fixture("sample-coffee-social", "Campus coffee social", "fellowship", timed(firstDay, 19)),
    fixture("sample-leadership-workshop", "From first ideas to action: a workshop on leading a student service project", "workshops", timed(shiftDay(today, 4)), {
      eligibility: "sait-students", registration: { status: "full", capacity: 16 },
      summary: "A sample workshop about turning a community idea into a practical student-led project.",
    }),
    fixture("sample-rotary-gathering", "Rotary learning day", "rotary", { kind: "all-day", start: nextMonth, end: shiftDay(nextMonth, 1), timezone: clubTimeZone }, {
      registration: { status: "closed" },
    }),
    volunteer(2, shiftDay(firstDay, 7)),
    fixture("sample-service-planning", "Service planning workshop", "workshops", timed(shiftDay(nextMonth, 2)), {
      registration: { status: "open", url: rubricUrl, deadline: evening(shiftDay(nextMonth, 1), 17) },
    }),
    fixture("sample-cancelled-social", "Interclub social", "fellowship", timed(shiftDay(today, 5)), { lifecycle: "cancelled" }),
    fixture("sample-past-workshop", "Project planning workshop", "workshops", timed(shiftDay(today, -5)), { registration: { status: "not-yet-open" } }),
    fixture("sample-private", "Private fixture", "rotary", timed(firstDay), { visibility: "private" }),
    fixture("sample-draft", "Draft fixture", "rotary", timed(firstDay), { publication: "draft" }),
  ];
}
