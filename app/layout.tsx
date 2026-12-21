import { CssVarsProvider } from "@/providers/css-vars";
import MUICacheProvider from "@/providers/mui-cache";
import { site } from "@/utilities/content";
import { CssBaseline } from "@mui/material";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Jost } from "next/font/google";

const prompt = Jost({
  variable: "--font-prompt",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const { title, description, ogImage } = site;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: {
    images: [{ ...ogImage, url: `${site.url}${ogImage.url}` }],
    type: "website",
    siteName: title,
  },
  twitter: { card: "summary_large_image", creator: site.twitterCreator },
  authors: [site.author],
};

type Props = { children: React.ReactNode };

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={prompt.className}>
        <InitColorSchemeScript attribute="class" />
        <MUICacheProvider>
          <CssVarsProvider>
            <CssBaseline />
            <Analytics />
            <SpeedInsights />
            {/* <GoogleTagManager gtmId={s} /> */}
            <GoogleAnalytics gaId={site.googleAnalyticsId} />
            {children}
          </CssVarsProvider>
        </MUICacheProvider>
      </body>
    </html>
  );
}
