import { notFound } from "next/navigation";
import { eventRequestTime, getPublicEvent } from "../../../../../../lib/event-repository";
import { EventDetail } from "../../../event-detail";
import { EventDialog } from "../../../event-dialog";

export { generateMetadata } from "../../../[slug]/page";

export default async function EventPreview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const now = eventRequestTime();
  const event = getPublicEvent(slug, now);
  if (!event) notFound();

  return (
    <EventDialog key={slug} slug={slug}>
      <EventDetail event={event} now={now} expanded />
    </EventDialog>
  );
}
