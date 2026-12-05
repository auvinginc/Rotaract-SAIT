import type { Eligibility, EventLifecycle, EventSchedule, Registration } from "../data/event-types";

export const clubTimeZone = "America/Edmonton";
export const eligibilityLabels: Record<Eligibility, string> = {
  everyone: "Open to everyone",
  "sait-students": "SAIT students",
  members: "Club members only",
  invitation: "Invitation only",
};

const dateKeys = new Map<string, Intl.DateTimeFormat>();
const dayFormats = new Map<string, Intl.DateTimeFormat>();

export function dayKey(instant: Date | number | string, timeZone = clubTimeZone): string {
  let format = dateKeys.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    dateKeys.set(timeZone, format);
  }
  return format.format(new Date(instant));
}

// UTC is only a carrier for calendar arithmetic on civil dates.
export function civilDate(day: string): Date {
  return new Date(`${day}T00:00:00Z`);
}

export function shiftDay(day: string, amount: number): string {
  const date = civilDate(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

export function shiftMonth(month: string, amount: number): string {
  const date = civilDate(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + amount);
  return date.toISOString().slice(0, 7);
}

export function formatDay(day: string, options: Intl.DateTimeFormatOptions): string {
  const key = JSON.stringify(options);
  let format = dayFormats.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat("en-CA", { ...options, timeZone: "UTC" });
    dayFormats.set(key, format);
  }
  return format.format(civilDate(day));
}

export function eventDays(schedule: EventSchedule) {
  return schedule.kind === "all-day"
    ? { first: schedule.start, last: shiftDay(schedule.end, -1) }
    : { first: dayKey(schedule.start), last: dayKey(Date.parse(schedule.end) - 1) };
}

export function hasEnded(schedule: EventSchedule, now: number): boolean {
  return schedule.kind === "all-day"
    ? dayKey(now, schedule.timezone) >= schedule.end
    : now >= Date.parse(schedule.end);
}

type TimedStatus = { schedule: EventSchedule; lifecycle: EventLifecycle; endsAtMs?: number };

function eventHasEnded(event: TimedStatus, now: number): boolean {
  return event.endsAtMs === undefined ? hasEnded(event.schedule, now) : now >= event.endsAtMs;
}

export function isUpcoming(event: TimedStatus, now: number): boolean {
  return event.lifecycle === "scheduled" && !eventHasEnded(event, now);
}

export function scheduleEnd(schedule: EventSchedule): number {
  if (schedule.kind === "timed") return Date.parse(schedule.end);

  // For Calgary all-day events, midnight falls outside the DST transition hour.
  const midnight = civilDate(schedule.end).getTime();
  const offsetAt = new Intl.DateTimeFormat("en-CA", { timeZone: schedule.timezone, timeZoneName: "longOffset" });
  const offset = (instant: number) => {
    const zone = offsetAt.formatToParts(instant).find(({ type }) => type === "timeZoneName")?.value;
    const digits = zone?.match(/([+-])(\d{2}):(\d{2})/);
    return digits ? (digits[1] === "-" ? -1 : 1) * (Number(digits[2]) * 60 + Number(digits[3])) * 60_000 : 0;
  };
  return midnight - offset(midnight - offset(midnight));
}

export function eventTiming(schedule: EventSchedule, timeZone = schedule.timezone) {
  const first = schedule.kind === "all-day" ? schedule.start : dayKey(schedule.start, timeZone);
  const last = schedule.kind === "all-day" ? shiftDay(schedule.end, -1) : dayKey(schedule.end, timeZone);
  const dateStyle = { month: "short", day: "numeric", year: "numeric" } as const;
  const date = first === last ? formatDay(first, dateStyle) : `${formatDay(first, dateStyle)} – ${formatDay(last, dateStyle)}`;
  if (schedule.kind === "all-day") return { date, time: "All day" };

  const time = new Intl.DateTimeFormat("en-CA", { timeZone, hour: "numeric", minute: "2-digit" });
  const zone = new Intl.DateTimeFormat("en-CA", { timeZone, timeZoneName: "short" });
  const start = new Date(schedule.start);
  const end = new Date(schedule.end);
  const zoneAt = (instant: Date) => zone.formatToParts(instant).find(({ type }) => type === "timeZoneName")?.value ?? timeZone;
  const startZone = zoneAt(start);
  const endZone = zoneAt(end);
  return {
    date,
    time: startZone === endZone
      ? `${time.format(start)} – ${time.format(end)} ${endZone}`
      : `${time.format(start)} ${startZone} – ${time.format(end)} ${endZone}`,
  };
}

export function eventAvailability(
  event: TimedStatus & { registration: Pick<Registration, "status" | "deadline"> },
  now: number,
): string {
  if (event.lifecycle === "cancelled") return "Cancelled";
  if (event.lifecycle === "postponed") return "Postponed";
  if (event.lifecycle === "completed" || eventHasEnded(event, now)) return "Event ended";
  if (event.registration.deadline && now >= Date.parse(event.registration.deadline) && event.registration.status !== "not-required") return "Registration closed";

  return {
    "not-required": "Registration not required",
    "not-yet-open": "Registration opens later",
    open: "Registration open",
    closed: "Registration closed",
    full: "Registration full",
  }[event.registration.status];
}

export function formatDeadline(instant: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short",
  }).format(new Date(instant));
}
