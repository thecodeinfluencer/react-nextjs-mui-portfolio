import ListeningCard from "@/components/listening-card";
import { TypoLink } from "@/components/typo-link";
import { navigation } from "@/utilities/content";
import { Card, Container, Grid, Paper, Stack } from "@mui/material";

export default function FooterSection() {
  return (
    <Paper
      square
      sx={{
        py: 5,
        borderTopColor: "divider",
        borderTopStyle: "solid",
        borderTopWidth: 2,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={1}>
          {navigation.footer.map((column, i) => (
            <Grid key={i} sx={{ my: 2 }} size={{ xs: 12, sm: 6, md: 4 }}>
              <Stack sx={{ px: 2 }}>
                {column.map(link => (
                  <TypoLink
                    key={link.href}
                    href={link.href}
                    internal={link.internal}
                    color={link.highlight}
                  >
                    {link.label}
                  </TypoLink>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Grid container spacing={1}>
          <Grid sx={{ my: 2 }} size={12}>
            <Card variant="outlined">
              <ListeningCard />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Paper>
  );
}
