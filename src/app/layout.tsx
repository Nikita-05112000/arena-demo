import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { THEME_BAR_COLOR, THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const title = "SYS-Arena | Tech, Gaming & Events in Odisha";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title,
    description: SITE.description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SYS-Arena: where technology meets competitive gaming" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: THEME_BAR_COLOR.dark,
  colorScheme: "light",
};

// Runs before the first paint so a saved soft-ivory choice never flashes warm ivory.
const themeScript = `try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=${JSON.stringify(THEME_BAR_COLOR.light)}}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script changes data-theme before React loads, so the server and browser may differ here.
    <html lang="en-IN" className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
