"use client";

import { ChevronLeft, ChevronRight, List, CalendarDays } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { EventCategory, EventListing } from "../../../data/event-types";
import { civilDate, dayKey, formatDay, isUpcoming, shiftDay, shiftMonth } from "../../../lib/event-time";
import { EventOpenLink } from "./event-open-link";
import { EventRow } from "./event-row";
import styles from "./events.module.css";

const pageSize = 6;
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function EventDiscovery({ events, categories, initialCategory, initialNow, initialToday }: {
  events: EventListing[];
  categories: EventCategory[];
  initialCategory?: string;
  initialNow: number;
  initialToday: string;
}) {
  const [now, setNow] = useState(initialNow);
  const today = now === initialNow ? initialToday : dayKey(now);
  const [view, setView] = useState<"list" | "calendar">("list");
  const [category, setCategory] = useState(initialCategory ?? "");
  const [selectedDay, setSelectedDay] = useState(today);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const dayButtons = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) setNow(Date.now());
    };
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    if (pendingFocus.current) {
      dayButtons.current.get(pendingFocus.current)?.focus();
      pendingFocus.current = null;
    }
  }, [selectedDay]);

  const month = selectedDay.slice(0, 7);
  const first = `${month}-01`;
  const nextMonth = `${shiftMonth(month, 1)}-01`;
  const monthLabel = formatDay(first, { month: "long", year: "numeric" });
  const filtered = events.filter((event) => !category || event.categoryId === category);
  const categoryById = new Map(categories.map((entry) => [entry.id, entry]));
  const inMonth = filtered.flatMap((event) => {
    const { first: start, last } = event.calendar;
    return start < nextMonth && last >= first ? [{ event, start, last }] : [];
  });
  const upcoming = inMonth.filter(({ event }) => isUpcoming(event, now));
  const nextEventDay = filtered.map((event) => ({ event, start: event.calendar.first }))
    .find(({ event, start }) => start >= nextMonth && isUpcoming(event, now))?.start;
  const activeDay = inMonth.filter(({ start, last }) => start <= selectedDay && last >= selectedDay);
  const firstCell = shiftDay(first, -civilDate(first).getUTCDay());
  const days = Array.from({ length: 42 }, (_, index) => shiftDay(firstCell, index));

  function chooseDay(day: string, focus = false) {
    if (focus) pendingFocus.current = day;
    setSelectedDay(day);
    setVisibleCount(pageSize);
  }

  function moveDay(event: KeyboardEvent<HTMLButtonElement>, date: string) {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    chooseDay(shiftDay(date, delta), true);
  }

  const row = (event: EventListing) => (
    <EventRow key={event.slug} event={event} category={categoryById.get(event.categoryId ?? "")} now={now} />
  );

  return (
    <>
      <div className={styles.toolbar} data-event-reveal="discovery-controls">
        <div className={styles.filters} role="group" aria-label="Filter events by category">
          {[{ id: "", name: "All Events" }, ...categories].map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => { setCategory(id); setVisibleCount(pageSize); }}>
              {name}
            </button>
          ))}
        </div>
        <div className={styles.views} role="group" aria-label="Event view">
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}><List size={18} aria-hidden /> List</button>
          <button type="button" aria-pressed={view === "calendar"} onClick={() => setView("calendar")}><CalendarDays size={17} aria-hidden /> Calendar</button>
        </div>
      </div>

      <div className={styles.monthBar}>
        <h3 aria-live="polite"><span key={month}>{monthLabel}</span></h3>
        <div className={styles.monthControls}>
          <button type="button" className={styles.monthArrow} aria-label="Previous month" onClick={() => chooseDay(`${shiftMonth(month, -1)}-01`)}><ChevronLeft size={21} aria-hidden /></button>
          <button type="button" onClick={() => chooseDay(today)}>Today</button>
          <button type="button" className={styles.monthArrow} aria-label="Next month" onClick={() => chooseDay(nextMonth)}><ChevronRight size={21} aria-hidden /></button>
        </div>
      </div>

      <div key={view} className={styles.discoveryView}>
        {view === "list" ? (
          <>
            {upcoming.length ? (
              <ul className={styles.eventRows} aria-label={`Upcoming events in ${monthLabel}`}>
                {upcoming.slice(0, visibleCount).map(({ event }) => row(event))}
              </ul>
            ) : <div className={styles.empty}>
              <p>No upcoming events match this month.</p>
              {nextEventDay && <button type="button" className={styles.textAction} onClick={() => chooseDay(nextEventDay)}>Go to the next event month <ChevronRight size={17} aria-hidden /></button>}
            </div>}
            {upcoming.length > visibleCount && (
              <button
                type="button"
                className={`button button-outline ${styles.more}`}
                onClick={(event) => {
                  const list = event.currentTarget.previousElementSibling;
                  const firstAdded = upcoming[visibleCount].event.slug;
                  setVisibleCount(visibleCount + pageSize);
                  requestAnimationFrame(() => [...(list?.querySelectorAll("h3 a") ?? [])]
                    .find((link) => link.getAttribute("href") === `/events/${firstAdded}`)?.closest("h3")?.querySelector("a")?.focus());
                }}
              >Show more events</button>
            )}
          </>
        ) : (
          <>
            <div className={styles.calendar} data-event-reveal="calendar" role="group" aria-label={`Calendar for ${monthLabel}`}>
              {weekdays.map((day) => <abbr className={styles.weekday} title={day} key={day}>{day.slice(0, 3)}</abbr>)}
              {days.map((date) => {
                const current = date === today;
                const outside = !date.startsWith(month);
                const entries = outside ? [] : inMonth.filter(({ start, last }) => start <= date && last >= date);
                const dateLabel = formatDay(date, { weekday: "long", month: "long", day: "numeric" });
                return (
                  <div className={styles.calendarCell} data-outside={outside} data-selected={selectedDay === date} key={date}>
                    <button
                      type="button"
                      className={styles.dayButton}
                      ref={(element) => { if (element) dayButtons.current.set(date, element); else dayButtons.current.delete(date); }}
                      aria-label={`${dateLabel}, ${entries.length} ${entries.length === 1 ? "event" : "events"}`}
                      aria-current={current ? "date" : undefined}
                      aria-pressed={selectedDay === date}
                      tabIndex={selectedDay === date ? 0 : -1}
                      onKeyDown={(event) => moveDay(event, date)}
                      onClick={() => chooseDay(date)}
                    >
                      <span>{Number(date.slice(-2))}</span>
                      {entries.length > 0 && <small className={styles.dayCount} key={entries.length}>{entries.length}</small>}
                    </button>
                    {entries.slice(0, 2).map(({ event }) => {
                      const categoryName = categoryById.get(event.categoryId ?? "")?.name;
                      const title = `${event.lifecycle === "cancelled" ? "Cancelled · " : event.lifecycle === "postponed" ? "Postponed · " : ""}${event.title}`;
                      return (
                        <EventOpenLink key={event.slug} className={styles.calendarEvent} category={event.categoryId} slug={event.slug} label={categoryName ? `${title} · ${categoryName}` : title}>
                          {categoryName && <abbr title={categoryName} aria-hidden="true">{categoryName.slice(0, 3)}</abbr>}{title}
                        </EventOpenLink>
                      );
                    })}
                    {entries.length > 2 && <button type="button" className={styles.moreOnDay} onClick={() => chooseDay(date)}>+{entries.length - 2} more</button>}
                  </div>
                );
              })}
            </div>
            <div className={styles.agenda}>
              <h3 aria-live="polite"><span key={selectedDay}>{formatDay(selectedDay, { weekday: "long", month: "long", day: "numeric" })}</span></h3>
              {activeDay.length ? <ul className={styles.eventRows}>{activeDay.map(({ event }) => row(event))}</ul>
                : <p className={styles.empty}>No events on this day{category ? " for this category" : ""}.</p>}
            </div>
          </>
        )}
      </div>
    </>
  );
}
