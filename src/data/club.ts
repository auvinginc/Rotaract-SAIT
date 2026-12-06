import { HandHeart, Sprout, Users } from "lucide-react";

export const clubEmail = "info@rotaractsait.ca";
export const instagramUrl = "https://www.instagram.com/rotaractsait/";
export const linkedinUrl = "https://ca.linkedin.com/company/rotaract-club-of-sait";
export const membershipApplicationUrl = "https://forms.gle/MQxC8NKsT6zyqoGs8";

type ExecutiveRecruitment = {
  status: "open" | "closed";
  heading: string;
  description: string;
  image?: ClubPhoto;
  deadline?: string;
  positions: { id: string; title: string; type: "executive" | "coordinator"; description?: string }[];
  applicationUrl: string;
};

export const executiveRecruitment: ExecutiveRecruitment = {
  status: "open",
  heading: "Help shape what's next.",
  description: "Bring your ideas, take initiative and help shape the future of our club.",
  positions: [],
  applicationUrl: "https://forms.cloud.microsoft/pages/responsepage.aspx?id=gyEv9Wef0kq2Vm91T-GWy3t9dUvPq_5ClbKhrCDZ2qlURjAyNFlNWE5YRk5YT1JRVVhVWkZRMTE1US4u&route=shorturl",
};

export const homeHref = "/";

export const navigation = [
  { label: "Home", href: homeHref },
  { label: "About", href: "/about" },
  { label: "Community Impact", href: "/community-impact" },
  { label: "Club Life", href: "/club-life" },
  { label: "Events", href: "/events" },
];
export const joinUs = { label: "Join Us", href: "/get-involved" };
export const contactAnchor = "contact";
export const contactHref = `${joinUs.href}#${contactAnchor}`;

export type ClubPhoto = { name: string; alt: string };

export type HeroPhoto = { label: string } & (
  | { type: "still"; image?: ClubPhoto }
  | { type: "motion"; image: ClubPhoto; video: string }
);

export const heroPhotos: HeroPhoto[] = [
  { type: "still", label: "Community volunteering" },
  { type: "still", label: "Fellowship and club socials" },
  { type: "still", label: "Campus activities and events" },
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

export const homepageClubIntroduction = "Rotaract SAIT is a student-led club. We bring students together to serve our community, build practical leadership skills and make connections on campus and through Rotary.";

export const activities: Activity[] = [
  {
    title: "Community Service",
    description: "Give your time through volunteering, fundraising and service projects that support our community.",
    photoLabel: "Volunteering",
    icon: HandHeart,
  },
  {
    title: "Leadership & Development",
    description: "Learn by doing. Practise teamwork and communication as you help plan and deliver club projects.",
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
