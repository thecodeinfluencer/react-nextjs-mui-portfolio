import Projects from "@/app/projects/projects";
import { pages, site } from "@/utilities/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: pages.projects.metaTitle,
  description: pages.projects.metaDescription,
  openGraph: {
    images: [
      { ...pages.projects.ogImage, url: `${site.url}${pages.projects.ogImage.url}` },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <Projects />
    </main>
  );
}
