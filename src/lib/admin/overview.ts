import "server-only";

import { readdir } from "node:fs/promises";
import type { Dirent } from "node:fs";
import { extname, join } from "node:path";
import { executiveTeam, publishedExecutives } from "../../data/about";
import { yearbookEditions } from "../../data/club-life-yearbook";
import { visibleClubResources } from "../../data/club-resources";
import { eventRecords } from "../../data/events";
import { getPublicEvents } from "../event-repository";
import { isUpcoming } from "../event-time";

function countFiles(entries: Dirent[], extensions: readonly string[]) {
  return entries.filter((entry) => entry.isFile() && extensions.includes(extname(entry.name).toLowerCase())).length;
}

export async function readAdminOverview() {
  const now = Date.now();
  const upcoming = getPublicEvents(now).events.filter((event) => isUpcoming(event, now));
  const resources = visibleClubResources();
  const [assets, resourceFiles] = await Promise.all([
    readdir(join(process.cwd(), "public"), { recursive: true, withFileTypes: true }),
    readdir(join(process.cwd(), "src/content/club-library"), { withFileTypes: true }),
  ]);
  const images = countFiles(assets, [".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);
  const videos = countFiles(assets, [".mp4", ".mov", ".webm"]);
  const documents = countFiles(resourceFiles, [".pdf"]);
  return {
    executives: publishedExecutives().length,
    publishedResources: resources.filter(({ status }) => status === "published").length,
    publishedEditions: yearbookEditions.filter(({ status }) => status === "published").length,
    upcomingEvents: upcoming.filter(({ sample }) => !sample).length,
    exampleEvents: upcoming.filter(({ sample }) => sample).length,
    media: { images, videos, documents, total: images + videos + documents },
    drafts: [
      { id: "about", label: "Executive biographies", count: executiveTeam.members.filter(({ biographyDraft }) => biographyDraft).length },
      { id: "resources", label: "Club resources", count: resources.filter(({ status }) => status === "draft").length },
      { id: "events", label: "Event drafts", count: eventRecords.filter(({ publication }) => publication === "draft").length },
      { id: "yearbook", label: "Yearbook editions", count: yearbookEditions.filter(({ status }) => status === "draft").length },
    ].filter(({ count }) => count > 0),
  };
}
