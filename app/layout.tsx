import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "I/O Tower | Commercial Offices for Sale in Oshiwara District Centre, Mumbai";
const description =
  "Explore 4,700 sq. ft. RERA carpet area full-floor offices at I/O Tower, with one office per floor, near Ram Mandir Station in Goregaon, Mumbai.";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL && { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }),
  title,
  description,
  authors: [{ name: "Pranav Constructions (PCPL)" }],
  alternates: { canonical: "/" },
  // No favicon: an empty data URI also stops browsers from requesting /favicon.ico.
  icons: { icon: "data:," },
  openGraph: {
    type: "website",
    siteName: "I/O Tower",
    title,
    description,
    images: [{ url: "/images/og-image.png", width: 1920, height: 1080, alt: "I/O Tower" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101413",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
