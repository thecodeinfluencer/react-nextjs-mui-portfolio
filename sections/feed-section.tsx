"use client";

import FeedCard from "@/components/feed-card";
import { feed, navigation, pages } from "@/utilities/content";
import { cardContainer } from "@/utilities/framer";
import { Masonry } from "@mui/lab";
import {
  Card,
  CardActionArea,
  CardContent,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import { Book, Element4, Microphone2 } from "iconsax-react";
import Link from "@/components/next-link";

const featuredIcons = { projects: Element4, blogs: Book, talks: Microphone2 };

export default function FeedSection() {
  return (
    <Paper
      square
      sx={{
        py: 10,
        borderTopColor: "divider",
        borderTopStyle: "solid",
        borderTopWidth: 2,
      }}
    >
      <Container maxWidth="lg">
        <Typography sx={{ textAlign: "center", mb: 8 }} variant="h5">
          {pages.home.featuredHeading}
        </Typography>
        <Masonry
          spacing={2}
          columns={{ xs: 1, sm: 2, md: 3 }}
          component={motion.div}
          variants={cardContainer}
          initial="hidden"
          animate="visible"
        >
          {feed
            .filter(({ featured }) => featured)
            .map(feed => (
              <FeedCard key={feed.title} feed={feed} />
            ))}
        </Masonry>

        <Grid container spacing={2} sx={{ mt: 4 }}>
          {navigation.featuredLinks.map(({ href: link, label, icon }) => {
            const Icon = featuredIcons[icon as keyof typeof featuredIcons];
            return (
            <Grid key={link} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card variant="outlined">
                <CardActionArea component={Link} href={link}>
                  <CardContent>
                    <Icon />
                    <Typography sx={{ mt: 1 }}>{label}</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
            );
          })}
        </Grid>
      </Container>
    </Paper>
  );
}
