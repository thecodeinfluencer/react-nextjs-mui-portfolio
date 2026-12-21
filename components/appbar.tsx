"use client";

import {
  ArrowForwardRounded,
  DarkModeOutlined,
  LightModeOutlined,
} from "@mui/icons-material";
import {
  Button,
  Container,
  IconButton,
  AppBar as MuiAppBar,
  Paper,
  Stack,
  useColorScheme,
} from "@mui/material";
import { labels, navigation } from "@/utilities/content";
import Link from "@/components/next-link";
import { useEffect, useState } from "react";

export default function AppBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  const { mode, setMode } = useColorScheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 5) setIsScrolled(true);
      else setIsScrolled(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Paper component={MuiAppBar} square sx={{ boxShadow: "none" }}>
      <Container maxWidth="lg">
        <Paper
          sx={{
            mt: 2,
            py: 2,
            px: 3,
            borderRadius: 24,
            bgcolor: !isScrolled ? "transparent" : "background.paper",
          }}
          elevation={isScrolled ? 4 : 0}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between"
            }}>
            <Button
              sx={{ display: { xs: "none", sm: "block" } }}
              LinkComponent={Link}
              href={navigation.brand.href}
            >
              {navigation.brand.label}
            </Button>
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: "center",
                justifyContent: { xs: "space-between", sm: "flex-start" },
                width: { xs: "100%", sm: "inherit" }
              }}>
              <Button
                variant="outlined"
                endIcon={<ArrowForwardRounded />}
                LinkComponent={Link}
                href={navigation.cta.href}
              >
                {navigation.cta.label}
              </Button>
              <IconButton
                aria-label={labels.changeColorMode}
                onClick={() => setMode(mode == "dark" ? "light" : "dark")}
              >
                {mode == "dark" ? <LightModeOutlined /> : <DarkModeOutlined />}
              </IconButton>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Paper>
  );
}
