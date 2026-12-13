import type { Metadata } from "next";
import { site } from "../lib/site";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/kalam/latin-400.css";
import "./style.css";
const title = "Placement Wrapped 2026 — Your placement season, recapped";
const description =
  "Turn your Indian campus placement season into a personal yearbook card. Count the OAs, meet your placement personality and share your 2026 Wrapped.";
export const metadata: Metadata = {
  metadataBase: site,
  title,
  description,
  keywords: [
    "Indian campus placements",
    "Placement Wrapped 2026",
    "engineering placement recap",
  ],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
