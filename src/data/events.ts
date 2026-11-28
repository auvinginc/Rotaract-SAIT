import type { EventCategory, EventRecord } from "./event-types";

export const eventCategories: EventCategory[] = [
  { id: "volunteering", name: "Volunteering", description: "Community service and charitable initiatives." },
  { id: "fellowship", name: "Fellowship", description: "Club socials and shared experiences." },
  { id: "workshops", name: "Workshops", description: "Learning, leadership, and personal and professional development." },
  { id: "rotary", name: "Rotary", description: "District, interclub, and other Rotary opportunities." },
];

// Add confirmed website events here until a backend is connected. Keep slugs immutable.
export const eventRecords: EventRecord[] = [];

// Editorial placeholders for the approved homepage, without scheduled dates.
export const eventPreviewPlaceholders = [
  { title: "Food bank volunteer shift", category: "Volunteering" },
  { title: "Club meetup", category: "Club meeting" },
  { title: "Campus coffee social", category: "Fellowship" },
];
