import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://anthony-mk.vercel.app";
const siteTitle = "Anthony Mwaura | Full-Stack Engineer";
const siteDescription =
  "Full-stack engineer in Kenya building payment systems, POS platforms and AI-assisted workflows with Next.js, Node.js, TypeScript, PostgreSQL and Go. Open to full-time and remote roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Anthony Mwaura",
  },
  description: siteDescription,
  keywords: [
    "full-stack engineer Kenya",
    "Next.js developer",
    "Node.js",
    "TypeScript",
    "Go",
    "M-Pesa Daraja integration",
    "POS system",
    "fintech",
    "remote developer",
    "Anthony Mwaura",
  ],
  authors: [{ name: "Anthony Mwaura" }],
  creator: "Anthony Mwaura",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Anthony Mwaura",
    locale: "en_KE",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/banner.jpeg",
        width: 1141,
        height: 572,
        alt: "Anthony Mwaura — Full-Stack Engineer: i build software kenyan businesses actually run on.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/banner.jpeg"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4EFE4" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${spaceMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
