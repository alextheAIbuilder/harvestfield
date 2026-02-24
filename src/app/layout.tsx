import type { Metadata } from "next";
import { Merriweather, Lato } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "HarvestField Farms – Organic CSA & Farm Fresh Produce",
  description:
    "Join our Community Supported Agriculture program and receive a weekly box of certified organic, locally grown produce. Farm tours, farmers markets, and seasonal goodness.",
  keywords: "CSA, organic farm, community supported agriculture, local produce, farm fresh",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${merriweather.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}
