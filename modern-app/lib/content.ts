import raw from "./content.json";
export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  load: string;
  pixels: string[];
  url: string;
  urlLabel: string;
  blocks: (
    { type: "p" | "h2"; text: string } | { type: "ul"; items: string[] }
  )[];
  image: string;
  alt: string;
  imageWidth: number;
  imageHeight: number;
  caption: string;
  goals: { title: string; text: string }[];
};
export type RecommendationData = (typeof raw.recommendations)[number];
export type RoleData = (typeof raw.roles)[number];
const data = { ...raw, projects: raw.projects as Project[] };
export default data;
