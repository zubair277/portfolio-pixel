import data from "./content.json";

export type Project = (typeof data.projects)[number];
export type RecommendationData = (typeof data.recommendations)[number];
export type RoleData = (typeof data.roles)[number];
