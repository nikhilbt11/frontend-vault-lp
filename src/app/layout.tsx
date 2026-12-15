import type { Metadata } from "next";
import "./globals.css";
import { MetaPixel } from "@/components/MetaPixel";

export const metadata: Metadata = {
  metadataBase: new URL("https://steelmind.store"),
  title: "SteelMind — 1,000+ Frontend & Full-Stack Interview Questions & Answers",
  description: "SteelMind: 500 real production scenarios, debugging challenges and architecture deep dives for Indian tech interviews.",
  openGraph: {
    title: "SteelMind — 1,000+ Frontend & Full-Stack Interview Questions & Answers",
    description: "500 real production scenarios, debugging challenges and architecture deep dives for Indian tech interviews.",
    url: "https://steelmind.store",
    siteName: "SteelMind",
    type: "website",
  },
  verification: {
    other: {
      "facebook-domain-verification": ["pldk7svnvs7vttor49sgltx48zr8s8"],
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MetaPixel />{children}</body></html>;
}
