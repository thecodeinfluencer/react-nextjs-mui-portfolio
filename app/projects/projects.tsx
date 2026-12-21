"use client";

import FeedCard from "@/components/feed-card";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { feed, navigation, pages } from "@/utilities/content";
import { cardContainer, cardItem } from "@/utilities/framer";
import { ArrowBackRounded } from "@mui/icons-material";
import { Masonry } from "@mui/lab";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import Link from "@/components/next-link";

export default function Projects() {
  return (
    <>
      <Paper square sx={{ py: 10 }}>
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
              {pages.projects.heading}
            </Typography>
            <Box />
          </Stack>
          <Masonry
            component={motion.div}
            variants={cardContainer}
            initial="hidden"
            animate="visible"
            spacing={2}
            columns={{ xs: 1, sm: 2, md: 3 }}
          >
            {[...feed]
              .filter(feed => feed.type === "project")
              .sort((a, b) => {
                const monthMap = {
                  Jan: 0,
                  Feb: 1,
                  Mar: 2,
                  Apr: 3,
                  May: 4,
                  Jun: 5,
                  Jul: 6,
                  Aug: 7,
                  Sep: 8,
                  Oct: 9,
                  Nov: 10,
                  Dec: 11,
                };
                function parseStartDate(dateStr: string) {
                  if (!dateStr) return 0;
                  const [month, year] = dateStr.split(" ");
                  return new Date(
                    Number(year),
                    monthMap[month as keyof typeof monthMap],
                    1
                  ).getTime();
                }
                const aDate = parseStartDate(a.details?.startDate);
                const bDate = parseStartDate(b.details?.startDate);
                return bDate - aDate;
              })
              .map(feed => (
                <motion.div key={feed.title} variants={cardItem}>
                  <FeedCard key={feed.title} feed={feed} />
                </motion.div>
              ))}
          </Masonry>
        </Container>
      </Paper>
      <FooterSection />
      <CTASection />
    </>
  );
}
