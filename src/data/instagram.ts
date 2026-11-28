export type InstagramPost = {
  url: string;
  kind: "photo" | "carousel" | "reel" | "video" | "post";
  caption?: string;
  published?: string;
  thumbnail?: string;
  alt?: string;
  video?: string;
};

type CuratedPost = {
  url: string;
  kind?: InstagramPost["kind"];
  caption?: string;
  published?: string;
  thumbnail?: string;
  alt?: string;
  video?: string;
};

export const instagramFeed: {
  mode: "automatic" | "manual";
  limit: number;
  excluded: string[];
  curated: CuratedPost[];
} = {
  mode: "automatic",
  limit: 4,
  excluded: [],
  curated: [
    {
      url: "https://www.instagram.com/reel/DfqJSK5SxqQ/",
      kind: "reel",
      published: "2026-11-12",
      thumbnail: "/images/instagram/recruitment-reel.webp",
      alt: "Rotaract SAIT’s ‘We’re hiring’ recruitment Reel",
      video: "/videos/instagram/recruitment-reel.mp4",
    },
    {
      url: "https://www.instagram.com/p/Dfag9HfBmta/",
      kind: "photo",
      published: "2026-11-06",
      thumbnail: "/images/instagram/mahrad-mir-vp-finance.webp",
      alt: "Meet Mahrad Mir, VP Finance",
    },
    {
      url: "https://www.instagram.com/p/DfaUwVKA01t/",
      kind: "photo",
      published: "2026-11-06",
      thumbnail: "/images/instagram/noah-turner-vp-events.webp",
      alt: "Meet Noah Turner, VP Events",
    },
    {
      url: "https://www.instagram.com/p/DeX715InYms/",
      kind: "carousel",
      published: "2026-10-11",
      thumbnail: "/images/instagram/club-week-carousel.webp",
      alt: "Club Week carousel cover with a collage of Rotaract SAIT members",
    },
  ],
};
