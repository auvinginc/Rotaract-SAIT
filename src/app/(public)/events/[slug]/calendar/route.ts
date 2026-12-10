import { eventICS } from "../../../../../lib/event-calendar";
import { getPublicEvent } from "../../../../../lib/event-repository";
import { isUpcoming } from "../../../../../lib/event-time";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const now = Date.now();
  const event = getPublicEvent(slug, now);
  if (!event) return new Response(null, { status: 404 });
  if (!isUpcoming(event, now)) return new Response("Calendar download unavailable.", { status: 410 });

  return new Response(eventICS(event), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.slug.replace(/[^a-z0-9-]/gi, "-")}.ics"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
