import { membershipApplicationUrl, type ClubPhoto } from "./club";

type ApplicationContent = {
  eyebrow: string;
  heading: string;
  description: string;
  applicationLabel: string;
  applicationUrl: string;
  photoLabel: string;
  image?: ClubPhoto;
};

export type MembershipFaq = {
  id: string;
  question: string;
  answer: string;
  status: "draft" | "published" | "hidden";
};

export const getInvolvedContent = {
  hero: {
    eyebrow: "Get Involved",
    headline: ["SHOW", "UP."],
    accent: "Stand out.",
    supportingText: "Give back. Get involved. Make it count.",
    ctaLabel: "Find your opportunity",
  },
  benefits: {
    eyebrow: "More than membership",
    heading: "Make more",
    accent: "of your time.",
  },
  applications: {
    eyebrow: "Find your place",
    heading: "Make it",
    accent: "your own.",
    executive: {
      eyebrow: "Leadership opportunities",
      applicationLabel: "Apply to be an executive",
      photoLabel: "Club leadership and teamwork",
    },
  },
  faq: {
    eyebrow: "A little clarity",
    heading: "Before you",
    accent: "jump in.",
  },
  resources: {
    eyebrow: "The club library",
    heading: "Good to",
    accent: "know.",
    description: "Get to know our club, understand your role and explore what membership means.",
  },
  contact: {
    eyebrow: "Let's connect",
    heading: "Still have",
    accent: "questions?",
    description: "Not sure where to start?\nWe're happy to help.",
    ctaLabel: "Let's talk",
  },
};

export const generalMembership: ApplicationContent = {
  eyebrow: "General membership",
  heading: "Be part of something bigger.",
  description: "Connect with others, give back to your community and make the most of your time at SAIT.",
  applicationLabel: "Apply to be a general member",
  applicationUrl: membershipApplicationUrl,
  photoLabel: "Fellowship and campus activities",
};

export const membershipFaq: MembershipFaq[] = [
  {
    id: "commitment",
    question: "What's the time commitment?",
    answer: "General membership is designed to be relatively low commitment. Join meetings, events and volunteer activities when you're reasonably able. Follow through on the tasks you take on and let the team know promptly if you need support.",
    status: "published",
  },
  {
    id: "member-activities",
    question: "What can I do as a general member?",
    answer: "You can attend events, volunteer, share ideas and support service projects or fundraisers. It's also a chance to meet other members, Rotaractors and Rotarians.",
    status: "published",
  },
  {
    id: "leadership",
    question: "Can I take on a leadership role later?",
    answer: "You can start by volunteering and take on more responsibility as you feel ready. Coordinator and executive roles are possible next steps for members who want to get more involved.",
    status: "published",
  },
  {
    id: "volunteer-hours",
    question: "Can my volunteer hours count towards CCR?",
    answer: "You can track eligible volunteer hours towards CCR recognition. Check whether a specific activity qualifies before counting those hours.",
    status: "published",
  },
  {
    id: "membership-confirmation",
    question: "How is my membership confirmed?",
    answer: "Read, sign and return the club's Code of Conduct. The Code says membership is confirmed once you've returned the signed acknowledgment and completed the other membership requirements.",
    status: "published",
  },
];

export type BenefitIcon = "connections" | "leadership" | "growth" | "service" | "mentorship" | "recognition";

export type MembershipBenefit = {
  id: string;
  title: string;
  description: string;
  icon: BenefitIcon;
  teaser?: string;
  order: number;
  visible: boolean;
};

export const membershipBenefits: MembershipBenefit[] = [
  { id: "connections", title: "Meaningful connections", teaser: "Find your people at SAIT and beyond.", description: "Meet fellow students and get to know Rotaractors and Rotarians.", icon: "connections", order: 1, visible: true },
  { id: "leadership", title: "Leadership", description: "Build confidence by taking initiative on projects you care about.", icon: "leadership", order: 2, visible: true },
  { id: "growth", title: "Professional growth", description: "Practise transferable skills like teamwork and communication.", icon: "growth", order: 3, visible: true },
  { id: "service", title: "Community impact", teaser: "Give your time to causes that matter.", description: "Give your time to service projects, fundraisers and awareness initiatives.", icon: "service", order: 4, visible: true },
  { id: "mentorship", title: "Mentorship", description: "Explore opportunities to learn from the wider Rotary community.", icon: "mentorship", order: 5, visible: true },
  { id: "recognition", title: "Volunteer recognition", teaser: "Keep track of the time you give.", description: "Track eligible volunteer hours toward CCR recognition.", icon: "recognition", order: 6, visible: true },
];
