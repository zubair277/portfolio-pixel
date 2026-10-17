import type { Metadata } from "next";
export const profile = {
  name: "Sayed Zubair",
  title: "Full Stack Developer & AI Enthusiast",
  location: "Goa, India",
  website: "https://www.sayedzubair.com/",
  email: "sayedzubair0304004@gmail.com",
  linkedin: "https://www.linkedin.com/in/sayed-zubair/",
  description:
    "Sayed Zubair, Full Stack Developer & AI Enthusiast in Goa, India. Building scalable web apps, mobile experiences and AI integrations.",
};
export function pageMetadata(
  title: string,
  path: string,
  description = profile.description,
): Metadata {
  const url = new URL(path, profile.website).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      url,
      siteName: profile.name,
      type: "website",
    },
  };
}
