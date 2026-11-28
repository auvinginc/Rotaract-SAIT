import { ArrowUpRight, CalendarPlus, Download } from "lucide-react";
import { PhotoSlot } from "../../components/photo-slot";
import type { PublicEvent } from "../../data/event-types";
import { eventCategories } from "../../data/events";
import { eventCalendarLinks } from "../../lib/event-calendar";
import { eligibilityLabels, eventAvailability, eventTiming, formatDeadline, isUpcoming } from "../../lib/event-time";
import { ShareEvent } from "./[slug]/share-event";
import { EventCategoryLabel } from "./event-row";
import styles from "./events.module.css";

export function EventDetail({ event, now, expanded = false }: { event: PublicEvent; now: number; expanded?: boolean }) {
  const timing = eventTiming(event.schedule);
  const status = eventAvailability(event, now);
  const calendar = isUpcoming(event, now) ? eventCalendarLinks(event) : undefined;
  const registrationUrl = status === "Registration open" ? event.registration.url : undefined;
  const category = eventCategories.find(({ id }) => id === event.categoryId);

  return (
    <>
      <header className={styles.detailHeader}>
        <div className={styles.rowLabels}>
          <EventCategoryLabel category={category} />
          {event.sample && <span className={styles.sample}>Sample event</span>}
          {event.recurring && <span className={styles.recurring}>Recurring</span>}
        </div>
        <h1 id={expanded ? "expanded-event-title" : undefined}>{event.title}</h1>
        <p>{event.summary}</p>
      </header>
      {event.cover && <div data-detail-photo><PhotoSlot label={event.title} variant={styles.detailPhoto} image={{ ...event.cover, sizes: "(max-width: 48rem) 92vw, 1150px" }} /></div>}

      <div className={styles.detailGrid}>
        <div className={styles.detailStory}>
          <h2>About this event</h2>
          <p className={styles.eventDescription}>{event.description}</p>
          {event.instructions?.length ? <div>
            <h3>Before you go</h3>
            <ul>{event.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ul>
          </div> : null}
          {event.photos?.length ? (
            <div className={styles.detailGallery}>
              {event.photos.map((image) => <PhotoSlot key={image.name} label={image.alt} variant={styles.detailPhoto} image={{ ...image, sizes: "(max-width: 48rem) 90vw, 380px" }} />)}
            </div>
          ) : null}
        </div>
        <aside className={styles.detailFacts} aria-labelledby="event-facts">
          <h2 id="event-facts">Event details</h2>
          <dl>
            <div><dt>When</dt><dd>{timing.date}<br />{timing.time}</dd></div>
            {event.location && <div><dt>Where</dt><dd>{event.location.label}{event.location.directionsUrl && <><br /><a className="text-link" href={event.location.directionsUrl}>Get directions <ArrowUpRight size={14} aria-hidden /></a></>}</dd></div>}
            <div><dt>Attendance</dt><dd>{eligibilityLabels[event.eligibility]}</dd></div>
            <div><dt>Registration</dt><dd><strong>{status}</strong>
              {event.registration.deadline && <><br />Deadline {formatDeadline(event.registration.deadline, event.schedule.timezone)}</>}
              {event.registration.capacity !== undefined && <><br />Capacity {event.registration.capacity}</>}
            </dd></div>
            {event.cost && <div><dt>Cost</dt><dd>{event.cost}</dd></div>}
            {event.organizer && <div><dt>Organizer</dt><dd>{event.organizer.email ? <a className="text-link" href={`mailto:${event.organizer.email}`}>{event.organizer.name}</a> : event.organizer.name}</dd></div>}
          </dl>
          {registrationUrl && <a className="button button-primary" href={registrationUrl}>{event.sample ? "Visit the club on Rubric" : "Register for this event"} <ArrowUpRight size={16} aria-hidden /></a>}
          <div className={styles.detailActions}>
            {calendar && (
              <details className={styles.calendarLinks}>
                <summary><CalendarPlus size={17} aria-hidden /> Add to Calendar</summary>
                <div>
                  <a href={calendar.google} target="_blank" rel="noopener noreferrer">Google Calendar <ArrowUpRight size={15} aria-hidden /></a>
                  <a href={`/events/${event.slug}/calendar`}>Apple Calendar <Download size={15} aria-hidden /></a>
                  <a href={calendar.outlook} target="_blank" rel="noopener noreferrer">Microsoft Outlook <ArrowUpRight size={15} aria-hidden /></a>
                  <a href={`/events/${event.slug}/calendar`}>Download ICS <Download size={15} aria-hidden /></a>
                </div>
                <p>These links add a snapshot of this event.</p>
              </details>
            )}
            <ShareEvent title={event.title} />
          </div>
        </aside>
      </div>
    </>
  );
}
