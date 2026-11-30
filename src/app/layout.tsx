import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { ThemeProvider } from "next-themes";
import ScrollToTop from "@/components/ScrollToTop";
import MotionProvider from "@/components/Common/MotionProvider";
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
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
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
          enableSystem={false}
          defaultTheme="light"
        >
          <MotionProvider>
            <Header />
            {children}
            <Footer />
            <ScrollToTop />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
