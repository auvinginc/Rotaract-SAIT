export const yearbookAnchor = "rotaract-yearbook";

export type YearbookPhoto = {
  id: string;
  order: number;
  label: string;
  caption?: string;
  tone?: "pink" | "neutral" | "plum";
  mediaId?: string;
  alt?: string;
  image?: { name: string; alt: string };
};

export type YearbookMemory = {
  id: string;
  order: number;
  layout: "feature" | "portrait" | "contact-sheet" | "full-photo" | "captioned";
  status: "draft" | "published";
  clubLifeReference?: string;
  title: string;
  description: string;
  date?: string;
  category?: string;
  photos: readonly YearbookPhoto[];
};

export type YearbookCover = {
  id: string;
  slug: string;
  title: readonly [string, string];
  subtitle?: string;
  coverStyle: "plum" | "cranberry" | "rosewood";
  volume: string;
  year: string;
  academicYearStart: number;
  cover: YearbookPhoto;
};

export type YearbookEdition = YearbookCover & {
  status: "draft" | "published" | "archived";
  publishedOn?: string;
  featured?: boolean;
  memories: readonly YearbookMemory[];
};

export const yearbookEditions: readonly YearbookEdition[] = [
  {
    id: "2026-2027",
    slug: "2026-2027",
    academicYearStart: 2026,
    coverStyle: "plum",
    title: ["Life,", "together."],
    volume: "01",
    year: "2026–2027",
    status: "published",
    cover: { id: "cover", order: 1, label: "Yearbook cover photograph", tone: "plum" },
    memories: [
      {
        id: "good-times",
        order: 1,
        status: "published",
        layout: "feature",
        title: "Good times, together.",
        category: "Fellowship",
        description: "Shared meals, time outdoors and a chance to know each other beyond our meetings.",
        photos: [
          { id: "outdoors", order: 1, label: "Time together outdoors", tone: "pink" },
          { id: "gatherings", order: 2, label: "Casual get-togethers", tone: "neutral" },
          { id: "shared-meals", order: 3, label: "Shared meals", tone: "plum" },
        ],
      },
      {
        id: "something-bigger",
        order: 2,
        status: "published",
        layout: "portrait",
        title: "Part of something bigger.",
        category: "Rotary connections",
        description: "Rotaract is a chance to meet people outside our usual circles and hear what brought them to Rotary.",
        photos: [
          { id: "rotary-network", order: 1, label: "Connections through Rotary", tone: "plum" },
          { id: "beyond-campus", order: 2, label: "Gatherings beyond campus", tone: "neutral" },
          { id: "fellow-rotarians", order: 3, label: "Getting to know the Rotary community", tone: "pink" },
        ],
      },
      {
        id: "little-things",
        order: 3,
        status: "published",
        layout: "contact-sheet",
        title: "It’s the little things.",
        category: "Everyday moments",
        description: "The conversations, small gestures and candid moments that make club life feel like our own.",
        photos: [
          { id: "between-meetings", order: 1, label: "Between meetings", caption: "Between meetings", tone: "neutral" },
          { id: "in-conversation", order: 2, label: "In conversation", caption: "In conversation", tone: "pink" },
          { id: "pitching-in", order: 3, label: "Pitching in", caption: "Pitching in together", tone: "plum" },
          { id: "candid-moments", order: 4, label: "Candid moments", caption: "A moment to remember", tone: "neutral" },
        ],
      },
    ],
  },
];

export function orderYearbookItems<T extends { order: number }>(items: readonly T[]) {
  return [...items].sort((a, b) => a.order - b.order);
}
