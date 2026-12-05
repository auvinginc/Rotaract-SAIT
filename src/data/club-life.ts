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
    order: 2,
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
    order: 3,
    visible: true,
  },
  {
    id: "dinner-together",
    src: "/images/club-life/dinner-together.webp",
    alt: "Two club members sitting together at a restaurant",
    focalPoint: { desktop: "50% 45%", mobile: "50% 44%" },
    order: 4,
    visible: true,
  },
  {
    id: "warehouse-team",
    src: "/images/club-life/warehouse-team.webp",
    alt: "Club members standing together in orange volunteer vests",
    focalPoint: { desktop: "49% 68%", mobile: "50% 64%" },
    order: 5,
    visible: true,
  },
  {
    id: "rotary-gathering",
    src: "/images/club-life/rotary-gathering.webp",
    alt: "Rotarians and guests sharing lunch in a chandelier-lit gathering room",
    focalPoint: { desktop: "50% 74%", mobile: "50% 60%" },
    order: 6,
    visible: true,
  },
];

const barbecuePhoto: ClubLifePhoto = {
  id: "club-bbq",
  src: "/images/club-life/club-bbq.webp",
  alt: "A club member cooking over a barbecue outdoors",
  focalPoint: { desktop: "50% 55%", mobile: "50% 58%" },
  order: 2,
  visible: true,
};

const clubLifePhotography = new Map([...clubLifeHeroPhotos, barbecuePhoto].map((photo) => [photo.id, photo]));

export const clubLifeFellowship = {
  eyebrow: "Fellowship & Friendship",
  heading: ["Good company.", "Great memories."],
  paragraphs: [
    "Some of the best moments happen outside of our meetings.",
    "From casual get-togethers to shared adventures, fellowship is where connections turn into friendships and our club becomes a community.",
  ],
  yearbookLabel: "Explore our yearbook",
  photoPlacements: [
    { id: "outdoor-gathering", placement: "gathering", caption: "Time together outdoors" },
    { id: "club-bbq", placement: "barbecue", caption: "A club barbecue" },
    { id: "dinner-together", placement: "dinner", caption: "Dinner with friends" },
  ],
} as const;

export const clubLifeFellowshipPhotos = clubLifeFellowship.photoPlacements.flatMap(({ id, placement, caption }) => {
  const photo = clubLifePhotography.get(id);
  return photo?.visible ? [{ photo, placement, caption }] : [];
});

export const clubLifeGrowth = {
  eyebrow: "Growth & Opportunity",
  heading: ["Beyond the", "classroom."],
  intro: "The experiences that shape us aren't always found in a lecture hall.",
  topics: [
    {
      id: "leadership",
      title: "Leadership in action",
      description: "Help turn an idea into an event or a service project. Take responsibility for part of the work and learn how to organize and lead alongside others.",
      photoLabel: "Leadership in action",
      tone: "pink",
    },
    {
      id: "connections",
      title: "Meaningful connections",
      description: "Get to know students from other programs, meet Rotarians and explore opportunities for networking and mentorship.",
      photoLabel: "Meaningful connections",
      tone: "neutral",
    },
    {
      id: "development",
      title: "Personal development",
      description: "Try a professional development workshop or stretch yourself on a club project. Practise communicating, working in a team and following through.",
      photoLabel: "Personal development",
      tone: "plum",
    },
  ],
} as const;

export const clubLifeClosing = {
  heading: ["Find your", "people."],
  supporting: ["Come for the opportunities.", "Stay for the connections."],
  ctaLabel: "Become a member",
} as const;
