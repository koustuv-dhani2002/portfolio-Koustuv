import { education, experience, featuredProjects, linkedinSnapshot, profile } from "./profile";
import { site } from "./site";

export const agentResources = {
  profile: {
    name: profile.fullName || profile.name,
    shortName: profile.name,
    biography:
      `${profile.fullName || profile.name} is a Liferay Backend Developer with 3+ years of enterprise experience at Liferay India Pvt. Ltd. (Global Services Team). Skilled in Liferay DXP 7.4, Java, OSGi module development, portal migrations, VAPT/SAST security hardening, and performance diagnostics.`,
    interests: profile.interests,
    source: `${site.url}/#about`,
  },
  experience: {
    entries: experience,
    status: experience.length ? "available" : "not_supplied",
    ...linkedinSnapshot,
    linkedin: profile.linkedin,
  },
  education: {
    entries: education,
    status: "available",
    ...linkedinSnapshot,
  },
  contact: {
    email: profile.email,
    emailUrl: `mailto:${profile.email}`,
    linkedin: profile.linkedin,
    github: profile.github,
    medium: profile.medium,
    resume: new URL(profile.resume, site.url).href,
    resumeContents: "not_supplied",
    sourceCode: profile.sourceCode,
    source: `${site.url}/#contact`,
  },
  featuredProjects: featuredProjects.map(
    ({ repo, title, description, category }) => ({
      repo,
      title,
      description,
      category,
      url: `${profile.github}/${repo}`,
    }),
  ),
};
