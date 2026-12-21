import FeedCard from "@/components/feed-card";
import MotionItem from "@/components/motion-item";
import MotionMasonry from "@/components/motion-masonry";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { feed, navigation, pages, site } from "@/utilities/content";
import { ArrowBackRounded } from "@mui/icons-material";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import type { Metadata } from "next";
import Link from "@/components/next-link";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: pages.talks.metaTitle,
  description: pages.talks.metaDescription,
  openGraph: {
    images: [
      { ...pages.talks.ogImage, url: `${site.url}${pages.talks.ogImage.url}` },
    ],
  },
};

export default function TalksPage() {
  return (
    <main>
      <Paper sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 8
            }}>
            <Button
              startIcon={<ArrowBackRounded />}
              LinkComponent={Link}
              href={navigation.home.href}
            >
              {navigation.home.label}
            </Button>
            <Typography sx={{ textAlign: "center" }} variant="h5">
              {pages.talks.heading}
            </Typography>
            <Box />
          </Stack>
          <MotionMasonry>
            {feed
              .filter(feed => feed.type == "talk")
              .map(feed => (
                <MotionItem key={feed.id}>
                  <FeedCard feed={feed} />
                </MotionItem>
              ))}
          </MotionMasonry>
        </Container>
      </Paper>
      <FooterSection />
      <CTASection />
    </main>
  );
}
