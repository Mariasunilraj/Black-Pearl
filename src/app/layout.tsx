import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BLACKPEARL CARBON | Coconut Shell Charcoal Manufacturing — COCOCORE INDUSTRIES",
  description:
    "Turning Nature's Waste into Industrial Wealth. Industrial coconut shell charcoal manufacturing, raw shell procurement, and bulk B2B supply under COCOCORE INDUSTRIES.",
  keywords: [
    "BLACKPEARL CARBON",
    "COCOCORE INDUSTRIES",
    "coconut shell charcoal",
    "industrial charcoal manufacturing",
    "biomass carbonization",
    "bulk coconut shell charcoal",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
