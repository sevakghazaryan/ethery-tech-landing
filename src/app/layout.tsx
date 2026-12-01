import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { ThemeProvider } from "next-themes";
import ScrollToTop from "@/components/ScrollToTop";
import RevealObserver from "@/components/Common/RevealObserver";
import StructuredData from "@/components/Common/StructuredData";
import { SITE_URL } from "@/utils/seo";
import type { Metadata, Viewport } from "next";

const dmsans = DM_Sans({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

// Monospace for technical labels, spec values and section markers.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

// Viewport configuration for all modern browsers
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    // The header bar is always night blue, so the browser chrome matches it in both themes.
    { media: "(prefers-color-scheme: light)", color: "#050C18" },
    { media: "(prefers-color-scheme: dark)", color: "#050C18" },
  ],
};

// Root metadata configuration
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon/favicon-logo16x16.svg", sizes: "16x16", type: "image/svg+xml" },
      { url: "/icon/favicon-logo32x32.svg", sizes: "32x32", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/icon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/icon/logo_vector.svg",
        color: "#467FC1",
      },
    ],
  },
  verification: {
    google: "xQZOqkrEqlUATyGM-PAR3CCqEuk_bTqCELvJsFqlIMI",
  },
  other: {
    "msapplication-TileColor": "#467FC1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${dmsans.variable} ${mono.variable} font-sans`} suppressHydrationWarning>
        <StructuredData type="organization" />
        <StructuredData type="website" />
        <ThemeProvider
          attribute="class"
          enableSystem
          defaultTheme="system"
          // Switch every colour at once; otherwise elements with colour
          // transitions fade at different speeds and the page looks half-switched.
          disableTransitionOnChange
        >
          <a
            href="#main"
            className="sr-only z-[60] rounded-lg bg-brand px-4 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
          >
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
          <RevealObserver />
        </ThemeProvider>
      </body>
    </html>
  );
}
