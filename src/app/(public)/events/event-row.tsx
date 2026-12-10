import { ArrowUpRight } from "lucide-react";
import { PhotoSlot } from "../../../components/photo-slot";
import type { EventCategory, EventListing } from "../../../data/event-types";
import { eligibilityLabels, eventAvailability, formatDay } from "../../../lib/event-time";
import { EventOpenLink } from "./event-open-link";
import styles from "./events.module.css";

export function EventCategoryLabel({ category }: { category?: EventCategory }) {
  return category ? <span className={styles.category} data-category={category.id}>{category.name}</span> : null;
}

export function EventRow({ event, category, now }: { event: EventListing; category?: EventCategory; now: number }) {
  const { first, time } = event.calendar;

  return (
    <li className={styles.eventRow} data-event-origin data-event-reveal={`row:${event.slug}`}>
      <time className={styles.dateTile} dateTime={first}>
        <span>{formatDay(first, { month: "short" })}</span>
        <strong>{formatDay(first, { day: "numeric" })}</strong>
      </time>
      {event.cover && <PhotoSlot label={event.title} variant={styles.rowPhoto} image={{ ...event.cover, sizes: "72px" }} />}
      <div className={styles.rowTitle}>
        <div className={styles.rowLabels}>
          <EventCategoryLabel category={category} />
          {event.sample && <span className={styles.sample}>Sample event</span>}
          {event.recurring && <span className={styles.recurring}>Recurring</span>}
        </div>
        <h3 data-event-origin-title><EventOpenLink slug={event.slug}>{event.title}</EventOpenLink></h3>
        <p>{time}{event.location && <> · {event.location.label}</>}</p>
      </div>
      <div className={styles.rowStatus}>
        <span>{eligibilityLabels[event.eligibility]}</span>
        <strong>{eventAvailability(event, now)}</strong>
      </div>
      <EventOpenLink className={styles.rowLink} slug={event.slug} label={`Event details for ${event.title}`}>
        <ArrowUpRight size={19} aria-hidden />
      </EventOpenLink>
    </li>
  );
}
