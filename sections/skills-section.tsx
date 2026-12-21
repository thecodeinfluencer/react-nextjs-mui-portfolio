import { pages, skillCategories, skills } from "@/utilities/content";
import {
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

export default function SkillsSection() {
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
          {pages.home.skillsHeading}
        </Typography>
        <Grid container spacing={1}>
          {skillCategories.map(category => (
            <Grid key={category.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography sx={{ fontWeight: "bold", mb: 2 }}>
                    {category.label}
                  </Typography>
                  {skills
                    .filter(skill => skill.category == category.id)
                    .map(skill => (
                      <Chip
                        key={skill.label}
                        label={skill.label}
                        sx={{ mr: 1, mb: 1 }}
                        variant="outlined"
                      />
                    ))}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Paper>
  );
}
