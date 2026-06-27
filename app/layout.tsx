import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/Footer";

const lufga = localFont({
  src: [
    { path: "../assets/fonts/LufgaThin.ttf", weight: "100", style: "normal" },
    {
      path: "../assets/fonts/LufgaThinItalic.ttf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../assets/fonts/LufgaExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../assets/fonts/LufgaExtraLightItalic.ttf",
      weight: "200",
      style: "italic",
    },
    { path: "../assets/fonts/LufgaLight.ttf", weight: "300", style: "normal" },
    {
      path: "../assets/fonts/LufgaLightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../assets/fonts/LufgaRegular.ttf",
      weight: "400",
      style: "normal",
    },
    { path: "../assets/fonts/LufgaItalic.ttf", weight: "400", style: "italic" },
    { path: "../assets/fonts/LufgaMedium.ttf", weight: "500", style: "normal" },
    {
      path: "../assets/fonts/LufgaMediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../assets/fonts/LufgaSemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/LufgaSemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
    { path: "../assets/fonts/LufgaBold.ttf", weight: "700", style: "normal" },
    {
      path: "../assets/fonts/LufgaBoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../assets/fonts/LufgaExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../assets/fonts/LufgaExtraBoldItalic.ttf",
      weight: "800",
      style: "italic",
    },
    { path: "../assets/fonts/LufgaBlack.ttf", weight: "900", style: "normal" },
    {
      path: "../assets/fonts/LufgaBlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-lufga",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// NOTE: `icons` and `openGraph.images` are intentionally NOT set here.
// They're handled by file-based metadata instead:
//   app/icon.png            -> favicon on every route
//   app/apple-icon.png      -> iOS home-screen icon on every route
//   app/opengraph-image.png -> link-preview card on every route
// File-based metadata can't be silently dropped by a page-level
// `metadata` export the way a JS `icons`/`openGraph.images` key can,
// since Next resolves it from the filesystem per-route, not by merging
// JS objects. Add those three files at the `app/` root (see
// favicon-og-setup.md for exact sizes/formats) and every page —
// including ones that define their own `metadata` — will pick them up
// automatically. A page can still override just for itself by adding a
// more specific file, e.g. app/projects/opengraph-image.png.
export const metadata: Metadata = {
  title: "Ibeneme Ikenna | Software Developer & ML Engineer",
  description:
    "Ibeneme Ikenna - Building thoughtful digital experiences and AI-powered solutions. Expert in React, Next.js, Node.js, Python, and AI Agents.",
  keywords: [
    "Ibeneme Ikenna",
    "Software Developer",
    "ML Engineer",
    "AI Developer",
    "Next.js",
    "React",
    "Full Stack Developer",
    "Nigeria",
  ],
  authors: [{ name: "Ibeneme Ikenna" }],
  openGraph: {
    title: "Ibeneme Ikenna | Software Developer & ML Engineer",
    description:
      "Building thoughtful digital experiences and AI-driven workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${lufga.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#0C0D0E] text-white font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
