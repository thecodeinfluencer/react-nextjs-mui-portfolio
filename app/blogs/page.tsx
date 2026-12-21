import Blogs from "./blogs";
import { pages, site } from "@/utilities/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: pages.blogs.metaTitle,
  description: pages.blogs.metaDescription,
  openGraph: {
    images: [
      { ...pages.blogs.ogImage, url: `${site.url}${pages.blogs.ogImage.url}` },
    ],
  },
};

export default function BlogsPage() {
  return (
    <main>
      <Blogs />
    </main>
  );
}
