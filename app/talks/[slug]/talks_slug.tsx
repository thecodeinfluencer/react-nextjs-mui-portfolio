"use client";

import WrongResource from "@/components/wrong-resource";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { feed, fill, pages, site } from "@/utilities/content";
import { cardPopup } from "@/utilities/framer";
import { ArrowBackRounded, OpenInNew, ShareRounded } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  IconButton,
  ListItemText,
  Paper,
  Stack,
  Typography,
  useColorScheme,
} from "@mui/material";
import { motion } from "motion/react";
import Link from "@/components/next-link";

export default function ViewTalk({ params }: { params: { slug: string } }) {
  const { mode } = useColorScheme();

  const thisFeed = feed.find(feed => `${feed.id}` == params.slug);

  if (thisFeed?.type != "talk") return <WrongResource resource="talk" />;

  return (
    <>
      <Paper
        square
        sx={{
          py: 10,
          backgroundImage: `url(${thisFeed.image})`,
          backgroundSize: "cover",
          backgroundBlendMode: "multiply",
          background: ({ palette }) => `linear-gradient(to bottom, 
            ${
              thisFeed.bgTheme || site.primaryColor[mode as "dark" | "light"]
            }22,
          ${mode == "light" ? "#f8f8f8" : palette.background.paper + "dd"} )`,
        }}
      >
        <Box
          sx={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <Container maxWidth="lg">
            <Stack direction="row" spacing={2} sx={{
              justifyContent: "space-between"
            }}>
              <Button
                startIcon={<ArrowBackRounded />}
                LinkComponent={Link}
                href={pages.talkDetail.backHref}
              >
                {pages.talkDetail.backLabel}
              </Button>
              <Stack direction="row" spacing={2} sx={{
                alignItems: "center"
              }}>
                <Button
                  variant="outlined"
                  endIcon={<OpenInNew />}
                  LinkComponent={Link}
                  href={thisFeed.slidesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {pages.talkDetail.slidesLabel}
                </Button>
                <IconButton
                  onClick={() => {
                    const vars = {
                      title: thisFeed.title,
                      url: window.location.href,
                    };
                    const data = {
                      url: window.location.href,
                      title: fill(pages.talkDetail.shareTitle, vars),
                      text: fill(pages.talkDetail.shareText, vars),
                    };
                    window?.navigator?.share &&
                      window?.navigator?.canShare(data) &&
                      window?.navigator?.share(data);
                  }}
                >
                  <ShareRounded />
                </IconButton>
              </Stack>
            </Stack>
            <Box
              sx={{
                mt: 2,
                borderRadius: 1,
                width: "100%",
                height: { xs: 200, sm: 300, md: 400 },
                backgroundImage: `url(${thisFeed?.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <Box sx={{ mt: 2 }}>
              {thisFeed?.tags?.map(tag => (
                <Chip
                  variant="outlined"
                  key={tag}
                  label={tag}
                  sx={{ mr: 1, mb: 1 }}
                />
              ))}
            </Box>
            <Typography variant="h5" sx={{ fontWeight: "bold", mt: 2 }}>
              {thisFeed?.title}
            </Typography>
            <Typography sx={{ mt: 2 }}>{thisFeed?.description}</Typography>
            <motion.div
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.8 }}
            >
              <Card
                component={motion.div}
                variants={cardPopup}
                elevation={0}
                sx={{ mt: 2 }}
              >
                <CardContent sx={{ backgroundColor: "transparent" }}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <ListItemText
                        primary={thisFeed.details?.event}
                        secondary={pages.talkDetail.eventLabel}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <ListItemText
                        primary={thisFeed.details?.location}
                        secondary={pages.talkDetail.locationLabel}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <ListItemText
                        primary={thisFeed.details?.community}
                        secondary={pages.talkDetail.communityLabel}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <ListItemText
                        primary={thisFeed.details.date}
                        secondary={pages.talkDetail.dateLabel}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </motion.div>
            {thisFeed.links?.length > 0 && (
              <motion.div
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.8 }}
              >
                <Card
                  component={motion.div}
                  variants={cardPopup}
                  elevation={0}
                  sx={{ mt: 2 }}
                >
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      {pages.talkDetail.linksHeading}
                    </Typography>
                    {thisFeed.links?.map(link => (
                      <Button
                        key={link.label}
                        LinkComponent={Link}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        endIcon={<OpenInNew />}
                        sx={{ mr: 1, mb: 1 }}
                        variant="outlined"
                      >
                        {link.label}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </Container>
        </Box>
      </Paper>
      <FooterSection />
      <CTASection />
    </>
  );
}
