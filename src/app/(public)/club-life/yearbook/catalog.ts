import { clubLifeFellowshipPhotos, clubLifeHeroPhotos } from "../../../../data/club-life";
import { orderYearbookItems, yearbookEditions, type YearbookCover, type YearbookEdition, type YearbookPhoto } from "../../../../data/club-life-yearbook";

const sharedPhotos = new Map(
  [...clubLifeHeroPhotos, ...clubLifeFellowshipPhotos.map(({ photo }) => photo)]
    .filter(({ visible }) => visible)
    .map((photo) => [photo.id, photo]),
);

function resolvePhoto(photo: YearbookPhoto): YearbookPhoto {
  const shared = photo.mediaId ? sharedPhotos.get(photo.mediaId) : undefined;
  const image = photo.image ?? (shared?.src.startsWith("/images/")
    ? { name: shared.src.slice("/images/".length), alt: shared.alt }
    : undefined);
  return {
    ...photo,
    caption: photo.caption ?? shared?.caption,
    image: image && { ...image, alt: photo.alt ?? image.alt },
  };
}

// Preview and public readers can both use the same normalization and page renderer.
function normalize(edition: YearbookEdition): YearbookEdition {
  return {
    ...edition,
    cover: resolvePhoto(edition.cover),
    memories: orderYearbookItems(edition.memories.filter(({ status }) => status === "published"))
      .map((memory) => ({ ...memory, photos: orderYearbookItems(memory.photos).map(resolvePhoto) })),
  };
}

export function publicYearbooks(editions: readonly YearbookEdition[] = yearbookEditions) {
  const visible = editions.filter((edition) =>
    edition.status !== "draft" && edition.memories.some((memory) => memory.status === "published"),
  ).sort((a, b) => b.academicYearStart - a.academicYearStart ||
    (b.publishedOn ?? "").localeCompare(a.publishedOn ?? "") || a.slug.localeCompare(b.slug));

  const published = visible.filter((edition) => edition.status === "published");
  const featured = published.find((edition) => edition.featured) ?? published[0];
  const archive = featured && published.length >= 2
    ? visible.filter((edition) => edition.slug !== featured.slug).map(coverSummary)
    : [];
  return { featured: featured && normalize(featured), archive };
}

function coverSummary({ id, slug, title, subtitle, coverStyle, volume, year, academicYearStart, cover }: YearbookEdition): YearbookCover {
  return { id, slug, title, subtitle, coverStyle, volume, year, academicYearStart, cover: resolvePhoto(cover) };
}

export function readYearbook(slug: string) {
  return readable(yearbookEditions.find((edition) => edition.slug === slug));
}

function readable(edition: YearbookEdition | undefined) {
  if (!edition || edition.status === "draft") return null;
  const normalized = normalize(edition);
  return normalized.memories.length ? normalized : null;
}
