import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "ReviseGCSE — Smart GCSE Revision",
    template: "%s | ReviseGCSE",
  },
  description:
    "Modern GCSE revision platform with practice questions, XP rewards, streak tracking, and progress dashboards for UK students.",
  keywords: ["GCSE", "revision", "study", "practice questions", "UK education", "exam prep"],
  authors: [{ name: "ReviseGCSE" }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "ReviseGCSE",
    title: "ReviseGCSE — Smart GCSE Revision",
    description: "Master your GCSEs with topic-based practice, XP, and streaks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReviseGCSE — Smart GCSE Revision",
    description: "Master your GCSEs with topic-based practice, XP, and streaks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
