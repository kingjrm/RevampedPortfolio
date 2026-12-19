import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: "#7C3AED",
};

export const metadata: Metadata = {
  title: "King Jerome P. Lacerna | Full Stack Developer & UI/UX Designer",
  description:
    "King Jerome P. Lacerna is a Product & Innovation Lead, Full Stack Developer, and UI/UX Designer specializing in Next.js, TypeScript, and user-centered digital products.",
  keywords: [
    "King Jerome P. Lacerna",
    "Full Stack Developer",
    "UI/UX Designer",
    "Batangas State University",
    "Plotoryx",
    "Giftly",
    "Bookside",
    "Responsys",
    "LibraLink"
  ],
  authors: [{ name: "King Jerome P. Lacerna" }],
  creator: "King Jerome P. Lacerna",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
