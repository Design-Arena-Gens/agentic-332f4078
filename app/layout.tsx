import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creative Photo Prompts",
  description: "Three cinematic photography prompts for realistic AI imagery",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
