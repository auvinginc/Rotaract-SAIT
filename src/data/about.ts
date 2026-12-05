import type { ClubPhoto } from "./club";

export type Executive = {
  name: string;
  position: string;
  portrait?: ClubPhoto;
  biography?: string;
  program?: string;
  linkedin?: string;
};

export const aboutPhotos: {
  group?: ClubPhoto;
  charter?: ClubPhoto;
  charterDetail?: ClubPhoto;
  service?: ClubPhoto;
  fellowship?: ClubPhoto;
} = {};

export const executiveTeam: { term: string; members: Executive[] } = {
  term: "2026–2027",
  members: [
    { name: "Shefa Khairullah", position: "President" },
    { name: "Karim Abdulla", position: "VP of External Relations" },
    { name: "Aylin Abbasova", position: "VP of Internal Relations" },
    { name: "Mahrad Mir", position: "VP Finance" },
    { name: "Saran-Ochir Sergelen", position: "VP Admin" },
    { name: "Joye Modi", position: "VP Events" },
    { name: "Noah Turner", position: "VP Events" },
    { name: "Kaniel Goldson", position: "Marketing Director" },
    { name: "Abe Armagan", position: "Past President" },
  ],
};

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
