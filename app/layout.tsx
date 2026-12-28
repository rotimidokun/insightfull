import type { Metadata } from "next";
import { Amaranth, Inter } from "next/font/google";
import "./globals.css";

/* Amaranth 400/700 (with italic 700 for display accents); Inter variable */
const amaranth = Amaranth({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-amaranth",
  display: "swap",
});

// Inter is a variable font — loaded as the variable (single query) so the build
// doesn't fail with "next/font/google queries have exactly one entry". The
// 400/500/700 weights used across the site come from the wght axis.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Insightfull Creative Company",
  description: "Insightfull Creative Company: shaping culture globally.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${amaranth.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
