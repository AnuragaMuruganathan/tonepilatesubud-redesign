import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";

// Ramona: the typeface of the Tone logo, used for the whole site.
const ramona = localFont({
  src: [
    { path: "../../public/fonts/ramona-light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/ramona-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ramona-face",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3341";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tone Pilates Studio Ubud | Reformer & Cadillac Pilates in Bali",
  description:
    "Reformer and Cadillac Pilates in Peliatan, Ubud. Private, duet and group classes for every level, open every day 07.00–20.00.",
  icons: { icon: "/images/spiral-192.webp" },
  openGraph: {
    title: "Tone Pilates Studio Ubud",
    description: "Move, breathe, grow. Reformer and Cadillac Pilates in Ubud, Bali.",
    images: ["/images/studio-860.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6ecdc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ramona.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
