import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Maison Wendy | The Pleasure of Gathering",
  description:
    "Discover Maison Wendy, a Mediterranean-inspired restaurant concept. Explore a seasonal menu and request a table.",
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3002"),
  ...(process.env.SITE_URL ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Maison Wendy",
    description: "Good food. Unhurried moments.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Wendy",
    description: "Good food. Unhurried moments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
