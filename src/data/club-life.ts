export type ClubLifePhoto = {
  id: string;
  src: string;
  alt: string;
  focalPoint: { desktop: string; mobile: string };
  order: number;
  visible: boolean;
  caption?: string;
  experienceId?: string;
  albumId?: string;
};

// These preview crops come from the club's Club Week, Downtown Rotary and Food Bank materials.
export const clubLifeHeroPhotos: ClubLifePhoto[] = [
  {
    id: "rotary-fellowship",
    src: "/images/club-life/rotary-fellowship.webp",
    alt: "Club members and Rotarians smiling together in front of a Rotary banner",
    focalPoint: { desktop: "50% 64%", mobile: "53% 46%" },
    order: 6,
    visible: true,
  },
  {
    id: "outdoor-gathering",
    src: "/images/club-life/outdoor-gathering.webp",
    alt: "Club members gathered for a selfie outdoors",
    focalPoint: { desktop: "52% 60%", mobile: "56% 48%" },
    order: 1,
    visible: true,
  },
  {
    id: "club-social",
    src: "/images/club-life/club-social.webp",
    alt: "Friends from the club smiling and making peace signs at an indoor gathering",
    focalPoint: { desktop: "50% 74%", mobile: "48% 55%" },
    order: 2,
    visible: true,
  },
  {
    id: "dinner-together",
    src: "/images/club-life/dinner-together.webp",
    alt: "Two club members sitting together at a restaurant",
    focalPoint: { desktop: "50% 45%", mobile: "50% 44%" },
    order: 5,
    visible: true,
  },
  {
    id: "warehouse-team",
    src: "/images/club-life/warehouse-team.webp",
    alt: "Club members standing together in orange volunteer vests",
    focalPoint: { desktop: "49% 68%", mobile: "50% 64%" },
    order: 3,
    visible: true,
  },
  {
    id: "rotary-gathering",
    src: "/images/club-life/rotary-gathering.webp",
    alt: "Rotarians and guests sharing lunch in a chandelier-lit gathering room",
    focalPoint: { desktop: "50% 74%", mobile: "50% 60%" },
    order: 4,
    visible: true,
  },
];
