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
import Link from "@/components/next-link";

export default function ContributingPage() {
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
