import type { ClubPhoto } from "./club";

export type Executive = {
  id: string;
  name: string;
  position: string;
  portrait?: ClubPhoto & { position?: string };
  biography?: string;
  program?: string;
  linkedin?: string;
  order: number;
  published: boolean;
};

type ExecutiveRecord = Executive & {
  biographyDraft?: { text: string; sources: string[] };
};

export const aboutPhotos: {
  group?: ClubPhoto;
  charter?: ClubPhoto;
  charterDetail?: ClubPhoto;
  service?: ClubPhoto;
  fellowship?: ClubPhoto;
} = {};

export const executiveTeam: { term: string; members: ExecutiveRecord[] } = {
  term: "2026–2027",
  members: [
    {
      id: "shefa-khairullah", name: "Shefa Khairullah", position: "President", order: 1, published: true,
      program: "Bachelor of Business Administration, Management",
      linkedin: "https://www.linkedin.com/in/shefa-khairullah-b5b861164/",
      biographyDraft: {
        text: "Shefa began at SAIT in Automotive Management before continuing into Management. His interests include cars, fitness, movies and comedy. As a student volunteer at SAIT’s Interfaith Centre, he helps create the kind of welcoming space where students from different backgrounds can get to know one another.",
        sources: [
          "https://www.sait.ca/student-life/campus-life-and-community/interfaith-centre",
          "https://ca.linkedin.com/in/shefa-khairullah-b5b861164",
        ],
      },
    },
    { id: "karim-abdulla", name: "Karim Abdulla", position: "VP of External Relations", order: 2, published: true },
    {
      id: "aylin-abbasova", name: "Aylin Abbasova", position: "VP of Internal Relations", order: 3, published: true,
      program: "Business Administration, Supply Chain Management",
      linkedin: "https://www.linkedin.com/in/aylin-abbasova/",
      biographyDraft: {
        text: "Aylin studies supply chain management at SAIT and has volunteered across campus, from culinary student events to supporting teams at a technology startup pitch. She has also represented Rotaract SAIT at a district event in Red Deer. Before coming to Calgary, she helped teach young sailors in Azerbaijan.",
        sources: [
          "https://ca.linkedin.com/in/aylin-abbasova",
          "https://ca.linkedin.com/company/rotaract-club-of-sait",
        ],
      },
    },
    {
      id: "mahrad-mir", name: "Mahrad Mir", position: "VP Finance", order: 4, published: true,
      program: "Business Administration, Financial Services",
      linkedin: "https://www.linkedin.com/in/mahrad-mir-6617b41a6/",
      biographyDraft: {
        text: "Mahrad studies Financial Services and likes to spend his free time lifting weights, training in martial arts or cooking. He enjoys the strategy behind chess and video games, including Apex Legends. Those are a few of the interests he shared when Rotaract SAIT introduced him as VP Finance.",
        sources: [
          "https://www.instagram.com/p/Dfag9HfBmta/",
          "https://ca.linkedin.com/company/rotaract-club-of-sait",
        ],
      },
    },
    { id: "saran-ochir-sergelen", name: "Saran-Ochir Sergelen", position: "VP Admin", order: 5, published: true },
    {
      id: "joye-modi", name: "Joye Modi", position: "VP Events", order: 6, published: true,
      linkedin: "https://www.linkedin.com/in/joye-modi/",
      biographyDraft: {
        text: "Joye studies at SAIT, where her coursework explores business, leadership and operations. She has worked in hospitality at LOCAL Public Eatery and pursued additional learning in data science careers and Microsoft Word. Rotaract SAIT’s introduction highlights the care she brings to serving others through the club’s events.",
        sources: [
          "https://ca.linkedin.com/in/joye-modi",
          "https://ca.linkedin.com/company/rotaract-club-of-sait",
        ],
      },
    },
    {
      id: "noah-turner", name: "Noah Turner", position: "VP Events", order: 7, published: true,
      program: "Bachelor of Business Administration, Supply Chain Management",
      biographyDraft: {
        text: "Noah studies Supply Chain Management and plays both electric and acoustic guitar. Noah Kahan is his favourite artist, and away from music he enjoys travelling, horror movies and games, and time with family and friends. For all his interests, his dream car is a specific one, the Ferrari F40.",
        sources: [
          "https://www.instagram.com/p/DfaUwVKA01t/",
        ],
      },
    },
    {
      id: "kaniel-goldson", name: "Kaniel Goldson", position: "Marketing Director", order: 8, published: true,
      linkedin: "https://www.linkedin.com/in/kaniel-goldson-bb6a23290/",
      biographyDraft: {
        text: "Kaniel brings a love of technology and design to Rotaract SAIT’s marketing. His work outside the club includes web design projects through Kre8, where he helped redesign the Sandal Translation Services website. The club’s introduction also highlights the fresh ideas and creativity he brings to sharing its work.",
        sources: [
          "https://ca.linkedin.com/company/rotaract-club-of-sait",
          "https://ca.linkedin.com/company/workwithkreate",
        ],
      },
    },
    {
      id: "abe-armagan", name: "Abe Armagan", position: "Past President", order: 9, published: true,
      program: "B.Sc. Construction Project Management, SAIT ’26",
      linkedin: "https://www.linkedin.com/in/abe-armagan-youshouldreallyhirethisguy/",
      biographyDraft: {
        text: "Abe founded Rotaract SAIT and served as its charter president after holding student leadership roles with CPMSA and Saitsa. A graduate of SAIT’s Construction Project Management program and a 2026 President’s Medal recipient, he hopes to put his education to work on community infrastructure projects in Mauritania.",
        sources: [
          "https://www.sait.ca/link/stories/2026/06/abe-armagan",
          "https://ca.linkedin.com/in/abe-armagan-youshouldreallyhirethisguy",
        ],
      },
    },
    {
      id: "rebecca-pilch", name: "Rebecca Pilch", position: "Secretary", order: 10, published: true,
      linkedin: "https://www.linkedin.com/in/rebecca-pilch-58b590382/",
      biographyDraft: {
        text: "Rebecca’s campus involvement at SAIT includes the Accounting Society, Women in Business, the Management Student Association and the Finance Society. Her experience also includes work with the Panorama Hills Residents Association in Calgary. She brings that mix of campus and neighbourhood involvement to Rotaract SAIT as Secretary.",
        sources: [
          "https://ca.linkedin.com/in/rebecca-pilch-58b590382",
        ],
      },
    },
    {
      id: "lorie-tran", name: "Lorie Tran", position: "Club Success Director", order: 11, published: true,
      program: "Information Technology diploma, SAIT",
      biographyDraft: {
        text: "Lorie has used her background in information technology to help people build confidence with everyday digital tools. She has led community workshops, mentored learners and supported nonprofits with their work. SAIT recognized her volunteer contributions with a President’s Student Leadership Award. She now serves as Rotaract SAIT’s Club Success Director.",
        sources: [
          "https://calgarykoreanwomen.com/ckwa/lina-kim-copy-copy-copy/",
          "https://www.sait.ca/alumni/presidents-awards",
          "https://saitsa.com/wp-content/uploads/2026/04/2026-Saitsa-General-Election-CRO-Report-FINAL.pdf",
        ],
      },
    },
  ],
};

export function personalLinkedInUrl(value?: string) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.port || url.username || url.password
      || !/^(?:(?:www|[a-z]{2})\.)?linkedin\.com$/.test(url.hostname)) return undefined;
    const profile = /^\/in\/([^/]+)\/?$/.exec(url.pathname);
    if (!profile || !/^[\p{L}\p{N}_-]+$/u.test(decodeURIComponent(profile[1]))) return undefined;
    return `https://www.linkedin.com/in/${profile[1]}/`;
  } catch {
    return undefined;
  }
}

// Only approved public fields cross the server/client boundary.
export function publishedExecutives(): Executive[] {
  return executiveTeam.members
    .filter(({ published }) => published)
    .sort((a, b) => a.order - b.order)
    .map(({ id, name, position, portrait, biography, program, linkedin, order, published }) => ({
      id, name, position, portrait, biography, program, linkedin: personalLinkedInUrl(linkedin), order, published,
    }));
}

export const rotaryNetwork = [
  {
    region: "Closer to home",
    connections: [
      { name: "Rotary Club of Calgary North", description: "The Calgary Rotary club that sponsors Rotaract SAIT." },
      { name: "Rotary District 5360", description: "Our district covers southern Alberta and southwestern Saskatchewan. It belongs to Rotary International’s Zone 28." },
    ],
  },
  {
    region: "Around the world",
    connections: [
      { name: "Global Rotaract community", description: "Rotaract clubs around the world bring people together to serve and grow as leaders." },
      { name: "Rotary International", description: "Rotaract SAIT is affiliated with Rotary International, the worldwide network that connects Rotary and Rotaract clubs." },
    ],
  },
];
