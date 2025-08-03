import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Drip Burgers — Kenya’s Juiciest Burgers",
  description:
    "Welcome to Drip Burgers — where bold flavors, juicy patties, and legendary drips collide. Explore our signature burgers, loaded fries, and milkshakes made to perfection.",
  openGraph: {
    title: "Drip Burgers — Kenya’s Juiciest Burgers",
    description:
      "From double beef to BBQ crunch, discover why Drip Burgers is Kenya’s go-to spot for unforgettable bites.",
    url: "https://dripburgers.co.ke", // Replace with your domain
    siteName: "Drip Burgers",
    images: [
      {
        url: "https://dripburgers.co.ke/og-image.jpg", // Replace with actual image
        width: 1200,
        height: 630,
        alt: "Drip Burgers - Signature Stacks",
      },
    ],
    locale: "en_KE",
    type: "website", // ✅ fixed here
  },
  twitter: {
    card: "summary_large_image",
    title: "Drip Burgers — Kenya’s Juiciest Burgers",
    description:
      "Juicy, bold, unforgettable. Taste the drip that’s taking Kenya by storm.",
    images: ["https://dripburgers.co.ke/og-image.jpg"], // Replace accordingly
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
