import {
  BadgePlus, BookOpen, CalendarDays, ClipboardList, HandHeart, History,
  House, Images, LayoutDashboard, Link2, Settings, Shield, UsersRound, Camera,
} from "lucide-react";

export const publicPages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Community Impact", href: "/community-impact" },
  { label: "Events", href: "/events" },
  { label: "Club Life", href: "/club-life" },
  { label: "Get Involved", href: "/get-involved" },
] as const;

export const adminGroups = [
  {
    label: "Workspace",
    items: [
      { id: "", label: "Overview", icon: LayoutDashboard },
    ],
  },
  {
    label: "Website content",
    items: [
      { id: "homepage", label: "Homepage", icon: House },
      { id: "about", label: "About Us & Executive Team", icon: UsersRound },
      { id: "community-impact", label: "Community Impact", icon: HandHeart },
      { id: "events", label: "Events", icon: CalendarDays },
      { id: "club-life", label: "Club Life", icon: Camera },
      { id: "yearbook", label: "Yearbook", icon: BookOpen },
      { id: "get-involved", label: "Get Involved & Recruitment", icon: BadgePlus },
      { id: "resources", label: "Resources", icon: ClipboardList },
    ],
  },
  {
    label: "Management",
    items: [
      { id: "media", label: "Media Library", icon: Images },
      { id: "integrations", label: "Integrations", icon: Link2 },
      { id: "activity", label: "Activity & Revision History", icon: History },
      { id: "users", label: "Users & Permissions", icon: Shield },
      { id: "settings", label: "Website Settings", icon: Settings },
    ],
  },
] as const;

export const editorAreas = {
  homepage: { description: "Manage homepage copy, featured sections and media.", preview: "/" },
  about: { description: "Manage club history, executive profiles, portraits and personal LinkedIn links.", preview: "/about#our-team" },
  "community-impact": { description: "Manage impact initiatives, photographs and partner information.", preview: "/community-impact" },
  events: { description: "Manage event listings, scheduling and featured events.", preview: "/events" },
  "club-life": { description: "Manage Club Life stories, photographs and section order.", preview: "/club-life" },
  yearbook: { description: "Manage editions, memories, photographs and publication status.", preview: "/club-life#rotaract-yearbook" },
  "get-involved": { description: "Manage membership information, recruitment opportunities and application links.", preview: "/get-involved" },
  resources: { description: "Manage handbooks, PDFs, covers and their published versions.", preview: "/get-involved#resources" },
  media: { description: "Organize images, videos and documents for use across the website." },
  integrations: { description: "Manage connections for Instagram, event calendars and other services." },
  activity: { description: "Review publishing activity and previous versions of website content." },
  users: { description: "Manage executive invitations, permissions and authenticator requirements." },
  settings: { description: "Manage club contact information, social links and site-wide settings." },
} as const;

export function getAdminSection(id: string) {
  return adminGroups.flatMap((group) => [...group.items])
    .find((item) => item.id === id && item.id !== "");
}

export function adminHref(id: string) {
  return id ? `/admin/${id}` : "/admin";
}

