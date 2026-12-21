"use client";

// Next 16 doesn't let server components pass `next/link` into MUI's
// `LinkComponent` / `component` props directly. Re-exporting it from a
// client module makes it a client reference (per the MUI Next.js guide).
import Link from "next/link";

export default Link;
