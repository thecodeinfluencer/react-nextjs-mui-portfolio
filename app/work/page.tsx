import Work from "@/app/work/work";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { pages, site } from "@/utilities/content";

export async function generateMetadata() {
  return {
    metadataBase: new URL(site.url),
    title: pages.work.metaTitle,
    description: pages.work.metaDescription,
    openGraph: {
      images: [
        { ...pages.work.ogImage, url: `${site.url}${pages.work.ogImage.url}` },
      ],
    },
    twitter: { card: "summary_large_image", creator: site.twitterCreator },
  };
}

export default function WorkPage() {
  return (
    <main>
      <Work />
      <FooterSection />
      <CTASection />
    </main>
  );
}
