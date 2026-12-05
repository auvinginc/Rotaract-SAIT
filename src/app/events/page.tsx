import { ArrowDown, ArrowRight, ArrowUpRight, Globe, GraduationCap, HandHeart, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PhotoSlot } from "../../components/photo-slot";
import { joinUs } from "../../data/club";
import { eventRequestTime, getPublicEvents } from "../../lib/event-repository";
import { clubTimeZone, dayKey, eligibilityLabels, eventAvailability, eventTiming, formatDay } from "../../lib/event-time";
import { EventDiscovery } from "./event-discovery";
import { EventMotion } from "./event-motion";
import { EventOpenLink } from "./event-open-link";
import { EventCategoryLabel } from "./event-row";
import styles from "./events.module.css";

export const metadata: Metadata = {
  title: "Events | Rotaract Club of SAIT",
  description: "Find upcoming volunteering, fellowship, workshops, and Rotary events with Rotaract Club of SAIT in Calgary.",
};

const eventHighlights = [
  { label: "Make a difference", Icon: HandHeart },
  { label: "Build connections", Icon: Users },
  { label: "Learn and grow", Icon: GraduationCap },
  { label: "Explore Rotary", Icon: Globe },
];

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  const now = eventRequestTime();
  const { events, categories, featured } = getPublicEvents(now);
  const initialCategory = typeof category === "string" && categories.some(({ id }) => id === category) ? category : undefined;
  const date = featured?.calendar.first;
  const timing = featured && eventTiming(featured.schedule);
  const featuredCategory = featured && categories.find(({ id }) => id === featured.categoryId);

  return (
    <EventMotion>
      <header className={styles.hero}>
        <svg className={styles.heroCalendar} viewBox="0 0 1440 450" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
          <g className={styles.heroGrid}>
            <path d="M305 101H1440 M185 192H1440 M250 283H1440 M465 374H1440" />
            <path d="M468 51V401 M652 23V433 M836 39V447 M1020 12V450 M1204 0V450 M1388 39V450" />
          </g>
          <g className={styles.heroDates}>
            <text className={styles.heroExtra} x="488" y="84">03</text>
            <text className={styles.heroExtra} x="855" y="84">05</text>
            <text x="1041" y="84">06</text>
            <text x="1225" y="84">07</text>
            <text className={styles.heroExtra} x="671" y="175">11</text>
            <text x="1336" y="175">14</text>
            <text className={styles.heroExtra} x="855" y="266">19</text>
            <text x="1399" y="266">22</text>
            <text className={styles.heroExtra} x="671" y="357">25</text>
            <text className={styles.heroExtra} x="938" y="357">26</text>
            <text x="1225" y="357">28</text>
          </g>
          <g className={styles.heroInk}>
            <path pathLength="1" className={styles.heroExtra} d="M884 58C868 52 848 60 844 74S859 98 879 92c18-6 22-19 14-27-6-6-16-8-24-5" />
            <path pathLength="1" d="M1360 145c-17-4-36 3-39 17-4 17 18 25 38 19 16-5 22-17 15-26-4-6-14-8-22-7" />
            <path pathLength="1" className={styles.heroExtra} d="M848 275c18-6 36-7 58-7m-44 13c12-4 25-5 35-6" />
            <path pathLength="1" d="M1258 346q7 4 12 12 13-21 35-31" />
          </g>
        </svg>

        <div className={`shell ${styles.heroInner}`}>
          <div>
            <p className={`eyebrow ${styles.heroEyebrow}`}>Events</p>
            <h1>
              <span className={styles.heroWords}>Good things happen</span>{" "}
              <em className={styles.heroTogether}>together.</em>
            </h1>
          </div>
          <div className={styles.heroCopy}>
            <ul className={styles.heroHighlights}>
              {eventHighlights.map(({ label, Icon }) => (
                <li key={label}><Icon size={21} strokeWidth={1.65} aria-hidden /><span>{label}</span></li>
              ))}
            </ul>
            <Link className={styles.textAction} href="#event-discovery"><ArrowDown size={18} aria-hidden /> Browse events</Link>
          </div>
        </div>
      </header>

      {featured && date && timing && (
        <section className={styles.feature} aria-labelledby="featured-title">
          <div className={`shell ${styles.featureInner}`} data-event-origin>
            <figure className={styles.featureMedia}>
              <div className={styles.featureFrame} data-event-reveal="feature-photo">
                <PhotoSlot label="Featured event photo" variant={styles.featurePhoto} image={featured.cover && { ...featured.cover, sizes: "(max-width: 48rem) 92vw, 700px" }} />
              </div>
              <figcaption data-event-reveal="feature-date">
                <time dateTime={date}><strong>{formatDay(date, { day: "numeric" })}</strong> {formatDay(date, { month: "short" })}</time>
              </figcaption>
            </figure>
            <div className={styles.featureCopy}>
              <h2 id="featured-title" data-event-reveal="feature-heading">Coming up <em>next.</em></h2>
              <div data-event-reveal="feature-summary">
                <div className={styles.rowLabels}>
                  <EventCategoryLabel category={featuredCategory} />
                  {featured.sample && <span className={styles.sample}>Sample event</span>}
                </div>
                <h3 data-event-origin-title>{featured.title}</h3>
                <p>{featured.summary}</p>
              </div>
              <dl className={styles.featureFacts} data-event-reveal="feature-facts">
                <div><dt>When</dt><dd>{timing.date} · {timing.time}</dd></div>
                {featured.location && <div><dt>Where</dt><dd>{featured.location.label}</dd></div>}
                <div><dt>Attendance</dt><dd>{eligibilityLabels[featured.eligibility]}</dd></div>
                <div><dt>Registration</dt><dd>{eventAvailability(featured, now)}</dd></div>
              </dl>
              <div data-event-reveal="feature-link"><EventOpenLink slug={featured.slug} className="button button-light">View event details <ArrowUpRight size={17} aria-hidden /></EventOpenLink></div>
            </div>
          </div>
        </section>
      )}

      <section className={`shell ${styles.discovery}`} id="event-discovery" aria-labelledby="discovery-title">
        <div className={styles.discoveryIntro} data-event-reveal="discovery-intro">
          <h2 id="discovery-title">Find your next <em>opportunity.</em></h2>
          <p>Calendar times are shown in Calgary time ({clubTimeZone}).</p>
        </div>
        <EventDiscovery key={initialCategory ?? "all"} events={events} categories={categories} initialCategory={initialCategory} initialNow={now} initialToday={dayKey(now)} />
      </section>

      <section className={styles.join} aria-labelledby="events-join">
        <div className={`shell ${styles.joinInner}`} data-event-reveal="join">
          <h2 id="events-join">There’s a place <em>for you here.</em></h2>
          <div>
            <p>Discover new experiences, build meaningful connections and find your own way to make a difference.</p>
            <a href={joinUs.href} className="button button-light">Get involved <ArrowRight size={17} aria-hidden /></a>
          </div>
        </div>
      </section>
    </EventMotion>
  );
}
