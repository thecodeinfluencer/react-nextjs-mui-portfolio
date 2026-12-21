import { profile } from "@/utilities/content";
import { Socials } from "@/utilities/definitions";
import {
  GitHub,
  LinkedIn,
  Link as LinkIcon,
  Telegram,
  Twitter,
} from "@mui/icons-material";
import { IconButton, Stack } from "@mui/material";
import Link from "@/components/next-link";

// Icons are UI, not data: the JSON lists which networks to show.
const icons: Partial<Record<keyof Socials, typeof LinkIcon>> = {
  telegram: Telegram,
  twitter: Twitter,
  linkedIn: LinkedIn,
  github: GitHub,
};

export default function SocialsSection() {
  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: "center",
        mt: 2
      }}>
      {profile.headerSocials.map(network => {
        const Icon = icons[network] ?? LinkIcon;
        const url = profile.socials[network];
        return (
          <IconButton
            key={network}
            LinkComponent={Link}
            aria-label={url}
            href={url}
            target="_blank"
          >
            <Icon />
          </IconButton>
        );
      })}
    </Stack>
  );
}
