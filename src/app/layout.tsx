import type { Metadata, Viewport } from "next";
import { Libre_Baskerville, Unbounded } from "next/font/google";
import "./globals.css";

// Two families only: Unbounded (closest match to the logo wordmark) for display,
// Libre Baskerville (the original site's text face) for reading.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sovereign Bali Hotel | Four-star hotel in Tuban, Kuta",
  description:
    "Sovereign Bali Hotel: 197 rooms and suites, sky pool, spa, dining and event venues in Tuban, minutes from Ngurah Rai Airport and Kuta Beach.",
};

export const viewport: Viewport = {
  themeColor: "#efebe4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${unbounded.variable} ${baskerville.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
