"use client";

import WrongResource from "@/components/wrong-resource";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { feed, fill, pages, site } from "@/utilities/content";
import { cardPopup } from "@/utilities/framer";
import { ArrowBackRounded, OpenInNew, ShareRounded } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  IconButton,
  ListItemText,
  Stack,
  Typography,
  useColorScheme,
} from "@mui/material";
import { motion } from "motion/react";
import Link from "@/components/next-link";
import Markdown from "react-markdown";

export default function ViewProject({ params }: { params: { slug: string } }) {
  const { mode } = useColorScheme();

  const thisFeed = feed.find(feed => `${feed.id}` == params.slug);

  if (thisFeed?.type != "project") return <WrongResource resource="project" />;

  return (
    <>
      <Box
        sx={{
          py: 10,
          backgroundImage: `url(${thisFeed.image})`,
          backgroundSize: "cover",
          backgroundBlendMode: "multiply",
          background: ({ vars }) => `linear-gradient(to bottom, 
            ${
              thisFeed.bgTheme || site.primaryColor[mode as "dark" | "light"]
            }22,
          ${
            mode == "light" ? "#f8f8f8" : vars?.palette?.background.paper + "dd"
          } )`,
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" spacing={2} sx={{
            justifyContent: "space-between"
          }}>
            <Button
              startIcon={<ArrowBackRounded />}
              LinkComponent={Link}
              href={pages.projectDetail.backHref}
            >
              {pages.projectDetail.backLabel}
            </Button>
            <Stack direction="row" spacing={0.5} sx={{
              alignItems: "center"
            }}>
              {thisFeed.productLink && (
                <Button
                  variant="outlined"
                  endIcon={<OpenInNew />}
                  LinkComponent={Link}
                  href={thisFeed.productLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {pages.projectDetail.viewLabel}
                </Button>
              )}
              <IconButton
                onClick={() => {
                  const vars = {
                    title: thisFeed.title,
                    url: window.location.href,
                  };
                  const data = {
                    url: window.location.href,
                    title: fill(pages.projectDetail.shareTitle, vars),
                    text: fill(pages.projectDetail.shareText, vars),
                  };
                  window.navigator.canShare(data) &&
                    window.navigator.share(data);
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
              bgcolor: "background.paper",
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
          <Typography component="span" sx={{ mt: 2 }}>
            <Markdown>{thisFeed?.description}</Markdown>
          </Typography>
          {thisFeed.details.projectType == "Workplace" && (
            <Alert severity="info" sx={{ mt: 2 }}>
              {pages.projectDetail.confidentialNotice}
            </Alert>
          )}
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.8 }}
          >
            <Card
              component={motion.div}
              variants={cardPopup}
              elevation={mode == "light" ? 0 : 4}
              sx={{ mt: 2 }}
            >
              <CardContent>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <ListItemText
                      primary={thisFeed.details?.startDate}
                      secondary={pages.projectDetail.startDateLabel}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <ListItemText
                      primary={thisFeed.details?.endDate}
                      secondary={pages.projectDetail.endDateLabel}
                    />
                  </Grid>
                  {thisFeed.details?.releasedDate && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <ListItemText
                        primary={thisFeed.details?.releasedDate}
                        secondary={pages.projectDetail.releasedLabel}
                      />
                    </Grid>
                  )}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <ListItemText
                      primary={thisFeed.details?.projectType + pages.projectDetail.typeSuffix}
                      secondary={pages.projectDetail.typeLabel}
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
                elevation={mode == "light" ? 0 : 4}
                sx={{ mt: 2 }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    {pages.projectDetail.linksHeading}
                  </Typography>
                  {thisFeed.githubLink && (
                    <Button
                      LinkComponent={Link}
                      href={thisFeed.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNew />}
                      sx={{ mr: 1, mb: 1 }}
                      variant="outlined"
                    >
                      {pages.projectDetail.githubLabel}
                    </Button>
                  )}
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
      <FooterSection />
      <CTASection />
    </>
  );
}
