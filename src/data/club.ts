import { HandHeart, Sprout, Users } from "lucide-react";

export const rubricUrl = "https://campus.hellorubric.com/?s=14086";
export const instagramUrl = "https://www.instagram.com/rotaractsait/";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Team", href: "#our-team" },
  { label: "Events", href: "#events" },
  { label: "Community Impact", href: "#impact" },
  { label: "Get Involved", href: "#get-involved" },
];

export type ClubPhoto = { name: string; alt: string };

export const heroPhotos: { label: string; image?: ClubPhoto }[] = [
  { label: "Community volunteering" },
  { label: "Fellowship and club socials" },
  { label: "Campus activities and events" },
];

type Activity = {
  title: string;
  description: string;
  photoLabel: string;
  image?: ClubPhoto;
  icon: typeof HandHeart;
};

type ImpactProject = {
  id: string;
  title: string;
  description: string;
  photoLabel: string;
  image?: ClubPhoto;
};

export const activities: Activity[] = [
  {
    title: "Community Service",
    description: "Give your time through volunteer shifts and service projects that support local organizations.",
    photoLabel: "Volunteering",
    icon: HandHeart,
  },
  {
    title: "Leadership & Development",
    description: "Take initiative, build practical skills, and work with other students to bring projects to life.",
    photoLabel: "Student leadership",
    icon: Sprout,
  },
  {
    title: "Fellowship & Connections",
    description: "Make friends and get to know students across campus through socials, events, and shared experiences.",
    photoLabel: "Club socials",
    icon: Users,
  },
];

export const featuredImpactProject: ImpactProject = {
  id: "calgary-food-bank",
  title: "Calgary Food Bank",
  description: "Club members pitched in at the warehouse, picking and packing grocery orders for distribution.",
  photoLabel: "Food bank volunteering",
};

export const clubLifePhotos: { label: string; tone?: string; image?: ClubPhoto }[] = [
  { label: "Campus gatherings", tone: "tone-1" },
  { label: "Club socials" },
  { label: "Team activities", tone: "tone-2" },
];

type ClubEvent = {
  title: string;
  category: string;
  dateTime: string;
  location: string;
  sample?: boolean;
  image?: ClubPhoto;
  href?: string;
};

export const events: ClubEvent[] = [
  { title: "Food bank volunteer shift", category: "Volunteering", dateTime: "Date and time to be announced", location: "Calgary", sample: true },
  { title: "Club meetup", category: "Club meeting", dateTime: "Date and time to be announced", location: "Venue to be announced", sample: true },
  { title: "Campus coffee social", category: "Fellowship", dateTime: "Date and time to be announced", location: "Venue to be announced", sample: true },
];
