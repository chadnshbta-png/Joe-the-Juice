import type { Metadata, Viewport } from "next";
import { Roboto_Flex, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const robotoFlex = Roboto_Flex({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-flex",
  weight: ["300", "400", "500", "600", "700"],
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-condensed",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const SITE_URL = "https://www.joejuice.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Joe & The Juice — Where Passion Meets Refreshment",
    template: "%s · Joe & The Juice",
  },
  description:
    "Welcome to Joe & The Juice — where passion meets refreshment. Explore our menu of fresh juices, shakes, coffee and sandwiches. A vibrant experience that blends taste and energy.",
  keywords: [
    "Joe & The Juice",
    "juice bar",
    "healthy drinks",
    "sandwiches",
    "fresh food",
    "coffee",
    "shakes",
    "smoothies",
  ],
  authors: [{ name: "Joe & The Juice" }],
  creator: "Joe & The Juice",
  applicationName: "Joe & The Juice",
  icons: { icon: "/logo/Logo.svg" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Joe & The Juice — Where Passion Meets Refreshment",
    description:
      "Fresh juices, shakes, coffee and sandwiches. A vibrant experience that blends taste and energy.",
    siteName: "Joe & The Juice",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joe & The Juice",
    description:
      "Fresh juices, shakes, coffee and sandwiches. Taste meets energy.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7c1d9",
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
  // Let the layout paint edge-to-edge so we can manage the notch / home
  // indicator ourselves with env(safe-area-inset-*). No effect on desktop.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${robotoFlex.variable} ${robotoCondensed.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
