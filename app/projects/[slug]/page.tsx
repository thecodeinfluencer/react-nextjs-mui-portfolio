import { feed, fill, pages, site } from "@/utilities/content";
import { SlugPage } from "@/utilities/definitions";
import ViewProject from "./projects_slug";

export async function generateMetadata(props: SlugPage) {
  const params = await props.params;
  const thisFeed = feed.find((feed) => `${feed.id}` == params.slug);

  return {
    metadataBase: new URL(site.url),
    title: fill(pages.projectDetail.metaTitle, { title: thisFeed?.title ?? "" }),
    description: `${thisFeed?.summary}`,
    openGraph: { images: [{ url: thisFeed?.image, alt: thisFeed?.title }] },
    twitter: { card: "summary_large_image", creator: site.twitterCreator },
  };
}

export default async function ViewProjectPage(props: SlugPage) {
  const params = await props.params;
  return (
    <main>
      <ViewProject params={params} />
    </main>
  );
}
