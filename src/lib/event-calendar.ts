import type { PublicEvent } from "../data/event-types";

function calendarDate(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value.replaceAll("-", "");
  return new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function publicTitle(event: PublicEvent): string {
  return event.sample ? `Sample event: ${event.title}` : event.title;
}

export function eventCalendarLinks(event: PublicEvent) {
  const { schedule, description, location } = event;
  const allDay = schedule.kind === "all-day";
  const title = publicTitle(event);

  const google = new URL("https://calendar.google.com/calendar/render");
  google.search = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${calendarDate(schedule.start)}/${calendarDate(schedule.end)}`,
    details: description,
    location: location?.label ?? "",
    ...(allDay ? {} : { stz: schedule.timezone, etz: schedule.timezone }),
  }).toString();

  const outlook = new URL("https://outlook.live.com/calendar/0/deeplink/compose");
  outlook.search = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: title,
    startdt: allDay ? `${schedule.start}T00:00:00` : new Date(schedule.start).toISOString(),
    enddt: allDay ? `${schedule.end}T00:00:00` : new Date(schedule.end).toISOString(),
    allday: String(allDay),
    body: description,
    location: location?.label ?? "",
  }).toString();

  return { google: google.href, outlook: outlook.href };
}

const encoder = new TextEncoder();

function escapeText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/([;,])/g, "\\$1");
}

function foldLine(line: string): string {
  let result = "";
  let bytes = 0;
  for (const character of line) {
    const width = encoder.encode(character).length;
    if (bytes + width > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += character;
    bytes += width;
  }
  return result;
}

export function eventICS(event: PublicEvent): string {
  const { schedule, description, location } = event;
  const param = schedule.kind === "all-day" ? ";VALUE=DATE" : "";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rotaract Club of SAIT//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${escapeText(event.id)}@rotaractsait.ca`,
    `DTSTAMP:${calendarDate(event.modifiedAt)}`,
    `DTSTART${param}:${calendarDate(schedule.start)}`,
    `DTEND${param}:${calendarDate(schedule.end)}`,
    `SUMMARY:${escapeText(publicTitle(event))}`,
    `DESCRIPTION:${escapeText(description)}`,
    ...(location ? [`LOCATION:${escapeText(location.label)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ].map(foldLine).join("\r\n") + "\r\n";
}
