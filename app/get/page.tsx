"use client";

import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { navigation, pages, site } from "@/utilities/content";
import { ArrowBackRounded } from "@mui/icons-material";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import NextLink from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

export default function GetPage() {
  return (
    <>
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Stack
            sx={{ mb: 8 }}
            direction="row"
            alignItems="center"
            spacing={2}
            justifyContent="space-between"
          >
            <Button
              startIcon={<ArrowBackRounded />}
              LinkComponent={NextLink}
              href={navigation.home.href}
            >
              {navigation.home.label}
            </Button>
            <Typography sx={{ textAlign: "center" }} variant="h5">
              {pages.get.heading}
            </Typography>
            <Box />
          </Stack>
          <Box
            sx={{
              mt: 2,
              borderRadius: 1,
              width: "100%",
              height: { xs: 200, sm: 300, md: 400 },
              bgcolor: ({ palette }) => palette.background.paper,
              backgroundImage: `url(${site.url}${pages.get.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <Typography component="div" sx={{ mt: 2 }}>
            <Markdown
              components={{
                p: ({ children }) => <>{children}</>,
                a: ({ href, children }) => (
                  <Link href={href ?? "#"}>{children}</Link>
                ),
              }}
            >
              {pages.get.introMarkdown}
            </Markdown>
          </Typography>
        </Container>
      </Box>
      <FooterSection />
      <CTASection />
    </>
  );
}

type Props = { href: string; children: React.ReactNode };

const Link = ({ href, children }: Props) => {
  const [isShown, setIsShown] = useState(false);

  return (
    <Typography
      color="primary.main"
      component={NextLink}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ cursor: "pointer", textDecoration: isShown ? "underline" : "none" }}
      onMouseEnter={() => setIsShown(true)}
      onMouseLeave={() => setIsShown(false)}
    >
      {children}
    </Typography>
  );
};
