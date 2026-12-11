import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "KD Parlour · Beauty atelier in Tirunelveli",
  description:
    "Makeup, hair, mehendi, and skin at KD Parlour, a small studio in Tirunelveli, Tamil Nadu. Appointments Tuesday to Sunday.",
  openGraph: {
    title: "KD Parlour",
    description: "A quiet room for colour, cut, and ceremony.",
    images: [{ url: "/images/hero-portrait.jpg", alt: "Portrait from KD Parlour" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
