// app/icon.tsx

import { site } from "@/utilities/content";
import { ImageResponse } from "next/og";

const dimension = 32;

// Image metadata
export const size = {
  width: dimension,
  height: dimension,
};

export const contentType = "image/png"; // Must be 'image/png'

// Image generation function
export default function Icon() {
  return new ImageResponse(
    (
      // JSX element to render your icon
      <div
        style={{
          fontSize: dimension * 0.8,
          background: site.favicon.background,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: site.favicon.color,
          borderRadius: "0%",
          fontFamily: "Jost, Arial, sans-serif",
        }}
      >
        {site.favicon.letter}
      </div>
    ),
    // ImageResponse options
    { ...size }
  );
}
