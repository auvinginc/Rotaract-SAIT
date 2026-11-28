import { featuredImpactProject, type ClubPhoto } from "./club";

export type ImpactPhoto = { label: string; image?: ClubPhoto };
export type ImpactLink = { label: string; url: string };
type PublicationStatus = "draft" | "published" | "archived";
export type ImpactOrganization = {
  id: string;
  name: string;
  relationship: string;
  description: string;
  link: ImpactLink;
  status: PublicationStatus;
  order: number;
  logoApproval: "pending" | "approved";
  logo?: ClubPhoto & { width: number; height: number; source: string };
};

export type ImpactInitiative = {
  id: string;
  title: string;
  category: string;
  summary: string;
  cause: string;
  contribution: string;
  cover: ImpactPhoto;
  photos?: ImpactPhoto[];
  organizationIds: string[];
  support: ImpactLink & { kind?: "information" };
  featured: boolean;
  order: number;
  status: PublicationStatus;
  tone: "cranberry" | "rose" | "river" | "plum";
  metrics?: { label: string; value: number; period: string; verified: true; source: string }[];
  sources: ImpactLink[];
};

const districtSeptember = "https://www.rotary5360.ca/bulletin/View/47ba31a8-c5cd-4811-83fc-09fbc4596558";
const districtOctober = "https://www.rotary5360.ca/bulletin/View/a028c171-cf13-4af7-b9c2-7f7294630a16";
const foodBankVolunteer = "https://www.calgaryfoodbank.com/volunteer/";
const houseVolunteer = "https://ronaldmcdonaldhousealberta.org/volunteer/";
const cleanupVolunteer = "https://www.calgary.ca/volunteer/pathway-river-cleanup.html";

export const impactHeroPhoto: ImpactPhoto = { label: "Club members volunteering" };

export const impactInitiatives: ImpactInitiative[] = [
  {
    id: featuredImpactProject.id,
    title: featuredImpactProject.title,
    category: "Food security",
    summary: "Supporting access to food in Calgary through hands-on warehouse volunteering.",
    cause: "The Calgary Food Bank provides essential food to individuals and families experiencing food insecurity.",
    contribution: "In the warehouse, our members work alongside Calgary Food Bank staff to pick and pack food orders for distribution in our community.",
    cover: { label: featuredImpactProject.photoLabel, image: featuredImpactProject.image },
    photos: [{ label: "Picking and packing food orders" }],
    organizationIds: ["calgary-food-bank"],
    support: { label: "Volunteer with Calgary Food Bank", url: foodBankVolunteer },
    featured: true,
    order: 10,
    status: "published",
    tone: "cranberry",
    sources: [
      { label: "Rotary District 5360, October newsletter", url: districtOctober },
      { label: "Calgary Food Bank volunteer program", url: foodBankVolunteer },
    ],
  },
  {
    id: "ronald-mcdonald-house-alberta",
    title: "Ronald McDonald House Alberta",
    category: "Family support",
    summary: "Helping create comfort for families through meal-related volunteering.",
    cause: "Ronald McDonald House Alberta offers families a welcoming place to stay when they travel for their children’s medical care.",
    contribution: "Through dinner volunteering, we help create a welcoming space where families can share a meal and focus on being together.",
    cover: { label: "Dinner volunteering" },
    photos: [{ label: "Preparing a meal for families" }],
    organizationIds: ["ronald-mcdonald-house-alberta"],
    support: { label: "Support families", url: houseVolunteer },
    featured: true,
    order: 20,
    status: "published",
    tone: "rose",
    sources: [
      { label: "Ronald McDonald House Alberta, about", url: "https://ronaldmcdonaldhousealberta.org/about/" },
      { label: "Ronald McDonald House Alberta volunteer program", url: houseVolunteer },
    ],
  },
  {
    id: "bow-river-cleanup",
    title: "Bow River Community Cleanup",
    category: "Environmental stewardship",
    summary: "Helping protect the shared outdoor spaces that make Calgary our home.",
    cause: "Keeping Calgary’s pathways clean helps protect the river’s surroundings and makes shared spaces more welcoming.",
    contribution: "Our members collected litter along the Bow River pathway between Eau Claire Plaza and Prince’s Island, caring for public space we share with the rest of Calgary.",
    cover: { label: "Bow River pathway cleanup" },
    photos: [{ label: "Litter collection along the pathway" }],
    organizationIds: [],
    support: { label: "Explore cleanup opportunities", url: cleanupVolunteer },
    featured: true,
    order: 30,
    status: "published",
    tone: "river",
    sources: [
      { label: "Rotary District 5360, October newsletter", url: districtOctober },
      { label: "City of Calgary public cleanup opportunities", url: cleanupVolunteer },
    ],
  },
  {
    id: "afghan-recipes-calendar",
    title: "Afghan Recipes Calendar Initiative",
    category: "Education and international service",
    summary: "Supporting access to education for women in Afghanistan through international Rotary collaboration.",
    cause: "The Rotaract E-Club for Peace and Education helps women in Afghanistan access technology they need to continue their education.",
    contribution: "We supported the E-Club’s Afghan Recipes Calendar fundraiser by selling calendars at the Rotary District Conference and throughout the summer.",
    cover: { label: "Afghan Recipes Calendar fundraiser" },
    organizationIds: ["rotaract-e-club"],
    support: { label: "Learn about the initiative", url: districtSeptember, kind: "information" },
    featured: true,
    order: 40,
    status: "published",
    tone: "plum",
    sources: [
      { label: "Rotary District 5360, September newsletter", url: districtSeptember },
      { label: "Rotaract SAIT’s District Conference post", url: "https://www.linkedin.com/posts/rotaract-sait_rotary-rotaract-rotaractsait-activity-7477428176680271872-HLI-" },
    ],
  },
];

export const communityOrganizations: ImpactOrganization[] = [
  {
    id: "calgary-food-bank",
    name: "Calgary Food Bank",
    relationship: "Food security",
    status: "published",
    order: 10,
    logoApproval: "pending",
    description: "Helps people in Calgary access food when they need it.",
    link: { label: "Visit Calgary Food Bank", url: "https://www.calgaryfoodbank.com/" },
  },
  {
    id: "ronald-mcdonald-house-alberta",
    name: "Ronald McDonald House Alberta",
    relationship: "Family support",
    status: "published",
    order: 20,
    logoApproval: "pending",
    description: "Gives families a place to stay while they travel for their children’s medical care.",
    link: { label: "Visit Ronald McDonald House Alberta", url: "https://ronaldmcdonaldhousealberta.org/" },
  },
  {
    id: "rotaract-e-club",
    name: "Rotaract E-Club for Peace and Education",
    relationship: "International collaboration",
    status: "published",
    order: 30,
    logoApproval: "pending",
    description: "A fellow Rotaract club supporting educational opportunities for Afghan women through international service initiatives.",
    link: { label: "Meet the E-Club through District 5360", url: districtSeptember },
  },
];

export function getPublishedImpact() {
  const initiatives = impactInitiatives.filter(({ status }) => status === "published").sort((left, right) => left.order - right.order);
  const organizations = communityOrganizations
    .filter(({ status }) => status === "published")
    .sort((left, right) => left.order - right.order)
    .map((organization) => ({
      ...organization,
      logo: organization.logoApproval === "approved" ? organization.logo : undefined,
      initiativeIds: initiatives
        .filter(({ organizationIds }) => organizationIds.includes(organization.id))
        .map(({ id }) => id),
    }));

  return { initiatives, organizations };
}
