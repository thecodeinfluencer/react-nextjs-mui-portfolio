"use client";

import ContributionCard from "@/components/contribution-card";
import CTASection from "@/sections/cta-section";
import FooterSection from "@/sections/footer-section";
import { contributing, navigation, pages } from "@/utilities/content";
import { ArrowBackRounded } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  List,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";

export default function ContributingPage() {
  return (
    <>
      <Paper square sx={{ py: 10 }}>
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
              LinkComponent={Link}
              href={navigation.home.href}
            >
              {navigation.home.label}
            </Button>
            <Typography sx={{ textAlign: "center" }} variant="h5">
              {pages.contributing.heading}
            </Typography>
            <Box />
          </Stack>
          <Typography sx={{ mt: 2 }}>{pages.contributing.intro}</Typography>
          <Card sx={{ mt: 2 }} variant="outlined">
            <CardContent>
              <List>
                {contributing.map(cbn => (
                  <ContributionCard key={cbn.project} contribution={cbn} />
                ))}
              </List>
            </CardContent>
          </Card>
        </Container>
      </Paper>
      <FooterSection />
      <CTASection />
    </>
  );
}
