import type { Metadata } from "next";
import { Hedvig_Letters_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const hedvig = Hedvig_Letters_Sans({
  variable: "--font-hedvig",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Moviews | Find your favorite movies and TV shows.",
    template: "%s | Moviews",
  },
  description: "Your ultimate destination for movies and TV shows discovery.",
  keywords: ["movies", "tv shows", "streaming", "reviews", "tmdb", "moviews"],
  authors: [{ name: "Moviews Team" }],
  openGraph: {
    title: "Moviews | Find your favorite movies and TV shows.",
    description: "Discover the latest popular movies and TV shows.",
    url: "https://moviews.vercel.app", 
    siteName: "Moviews",
    images: [
      {
        url: "/og-image.jpg", 
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moviews",
    description: "Your ultimate destination for movies and TV shows discovery.",
    creator: "@moviews",
  },
  icons: {
    icon: "/moviews.svg",
  },
};

import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${hedvig.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
