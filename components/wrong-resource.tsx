import { ArrowBackRounded } from "@mui/icons-material";
import { Button, Stack, Typography } from "@mui/material";
import { fill, navigation, pages } from "@/utilities/content";
import Link from "@/components/next-link";

type Props = { resource?: string };

export default function WrongResource({ resource = "item" }: Props) {
  return (
    <Stack
      spacing={2}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        my: 5,
        height: "80vh"
      }}>
      <Typography variant="h5">
        {fill(pages.notFound.message, { resource })}
      </Typography>
      <Button startIcon={<ArrowBackRounded />} LinkComponent={Link} href={navigation.home.href}>
        {pages.notFound.backLabel}
      </Button>
    </Stack>
  );
}
