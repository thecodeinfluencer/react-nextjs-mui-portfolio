export type Feed =
  | {
      type: "project";
      bgTheme: string;
      id: number | string;
      title: string;
      summary: string;
      description: string;
      featured: boolean;
      image: string;
      tags: string[];
      githubLink: string;
      productLink: string;
      links: { label: string; url: string }[];
      details: {
        startDate: string;
        endDate: string;
        releasedDate?: string;
        projectType: "Personal" | "Client" | "Workplace";
      };
    }
  | {
      type: "talk";
      bgTheme: string;
      id: number | string;
      title: string;
      summary: string;
      description: string;
      featured: boolean;
      image: string;
      tags: string[];
      slidesLink: string;
      links: { label: string; url: string }[];
      details: {
        event: string;
        location: string;
        community: string;
        date: string;
      };
    }
  | {
      type: "blog";
      id: number | string;
      title: string;
      summary: string;
      featured: boolean;
      image: string;
      tags: string[];
      blogLink: string;
      details: { date: string };
    };

export type SkillCategory = "tools" | "languages" | "frameworks";

export type Skill = {
  label: string;
  category: SkillCategory;
  hidden?: boolean;
};

export type Testimonial = {
  name: string;
  linkedIn: string;
  comment: string;
  role: string;
  image: string;
  date: string;
};

export type Contribution = {
  project: string;
  image: string;
  link: string;
};

export type Socials = {
  twitter: string;
  github: string;
  linkedIn: string;
  devto: string;
  medium: string;
  hashnode: string;
  telegram: string;
  sessionize: string;
  figma: string;
};

export type Profile = {
  name: string;
  tagline: string;
  work: string;
  description: string;
  domain: string;
  avatar: { url: string; alt: string };
  gravatarUrl: string;
  spotify: { track: string; artist: string; album: string };
  socials: Socials;
  headerSocials: (keyof Socials)[];
};

export type SlugPage = {
  params: Promise<{ slug: string }>;
};

export type ExpLink = { label: string; url: string };

export type Experience = {
  company: string;
  role: string;
  duration: string;
  type: string;
  startDate: string;
  endDate: string;
  location: string;
  highlights: string[];
  tags: string[];
  links: ExpLink[];
};
