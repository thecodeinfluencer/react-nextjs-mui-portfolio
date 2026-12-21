// All site content lives in data/portfolio.json so it can be reused by any UI.
// This file only loads it and attaches TypeScript types.
import portfolio from "@/data/portfolio.json";
import {
  Contribution,
  Experience,
  Feed,
  Profile,
  Skill,
  SkillCategory,
  Testimonial,
} from "./definitions";

export const site = portfolio.site;
export const profile = portfolio.profile as Profile;
export const skillCategories = portfolio.skillCategories as {
  id: SkillCategory;
  label: string;
}[];
export const skills = (portfolio.skills as Skill[]).filter(s => !s.hidden);
export type NavLink = {
  label: string;
  href: string;
  internal?: boolean;
  highlight?: boolean;
};
export const navigation = portfolio.navigation as Omit<
  typeof portfolio.navigation,
  "footer"
> & { footer: NavLink[][] };
export const pages = portfolio.pages;
export const labels = portfolio.labels;
export const experience: Experience[] = portfolio.experience;
export const feed = portfolio.feed as Feed[];
export const testimonials: Testimonial[] = portfolio.testimonials;
export const contributing: Contribution[] = portfolio.contributing;

/** Replaces `{key}` placeholders in a JSON template string. */
export const fill = (template: string, vars: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (match, key) => vars[key] ?? match);
