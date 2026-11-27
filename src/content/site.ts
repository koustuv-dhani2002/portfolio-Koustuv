import { profile } from "./profile";

export const site = {
  url: "https://koustuv-dhani.netlify.app",
  title: `${profile.fullName || profile.name} — Liferay Backend Developer & Solutions Specialist`,
  description:
    `Explore ${profile.fullName || profile.name}’s portfolio: Liferay Backend Developer with 3+ years of experience in Liferay DXP 7.4, Java, OSGi, portal migrations, and enterprise cloud solutions.`,
  name: `${profile.fullName || profile.name} | ${profile.wordmark}`,
  image: "/social/portfolio-preview.png",
  imageAlt:
    `${profile.name}’s comic-inspired portfolio: Liferay backend developer, enterprise architecture, and technical writing.`,
};