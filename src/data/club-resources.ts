export type ClubResource = {
  id: string;
  title: string;
  description: string;
  file: string;
  cover: { file: string; width: number; height: number };
  pageCount: number;
  fileType: "PDF";
  version: string | null;
  updatedOn: string | null;
  order: number;
  status: "draft" | "published";
};

const clubResources: ClubResource[] = [
  {
    id: "general-information",
    title: "General Information",
    description: "Learn about our club, our purpose, our activities and the benefits of membership.",
    file: "rotaract-sait-general-information.pdf",
    cover: { file: "rotaract-sait-general-information.webp", width: 620, height: 438 },
    pageCount: 10,
    fileType: "PDF",
    version: null,
    updatedOn: null,
    order: 1,
    status: "published",
  },
  {
    id: "club-structure",
    title: "Club Structure, Roles & Responsibilities",
    description: "Understand our club's structure, membership responsibilities and leadership opportunities.",
    file: "rotaract-sait-club-structure.pdf",
    cover: { file: "rotaract-sait-club-structure.webp", width: 620, height: 478 },
    pageCount: 11,
    fileType: "PDF",
    version: null,
    updatedOn: null,
    order: 2,
    // Replace the original and its cover when the club approves the updated edition.
    status: "draft",
  },
  {
    id: "code-of-conduct",
    title: "Code of Conduct",
    description: "Learn about our shared values, standards of conduct and membership expectations.",
    file: "rotaract-sait-code-of-conduct.pdf",
    cover: { file: "rotaract-sait-code-of-conduct.webp", width: 620, height: 802 },
    pageCount: 5,
    fileType: "PDF",
    version: null,
    updatedOn: null,
    order: 3,
    status: "published",
  },
];

export function visibleClubResources() {
  return clubResources
    .filter(({ status }) => status === "published" || process.env.NODE_ENV === "development")
    .sort((a, b) => a.order - b.order);
}
