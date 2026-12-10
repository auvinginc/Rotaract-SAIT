import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventRequestTime, getPublicEvent } from "../../../../lib/event-repository";
import { EventDetail } from "../event-detail";
import styles from "../events.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getPublicEvent(slug, eventRequestTime());
  if (!event) return { title: "Event unavailable | Rotaract Club of SAIT", robots: { index: false, follow: false } };

  const title = `${event.sample ? "Sample event: " : ""}${event.title} | Rotaract Club of SAIT`;
  const url = `https://rotaractsait.ca/events/${encodeURIComponent(event.slug)}`;
  return {
    title,
    description: event.summary,
    ...(event.sample ? { robots: { index: false, follow: false } } : { alternates: { canonical: url } }),
    openGraph: {
      title,
      description: event.summary,
      ...(event.sample ? {} : { url }),
      images: event.cover ? [{ url: `https://rotaractsait.ca/images/${event.cover.name}`, alt: event.cover.alt }] : [],
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const now = eventRequestTime();
  const event = getPublicEvent(slug, now);
  if (!event) notFound();

  return (
    <main id="main-content" className={`shell ${styles.detail}`}>
      <Link className={styles.textAction} href="/events"><ArrowLeft size={17} aria-hidden /> All events</Link>
      <EventDetail event={event} now={now} />
    </main>
  );
}
