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

export const viewport = {
  themeColor: "#6366F1",
};

export const metadata: Metadata = {
  title: "King Jerome P. Lacerna | Web Developer & Creative Designer",
  description: "King Jerome P. Lacerna is an aspiring IT professional and full stack developer specializing in responsive web applications, design systems, and user-centered digital solutions.",
  keywords: [
    "King Jerome P. Lacerna",
    "Full Stack Developer",
    "Web Developer",
    "IT Support",
    "Batangas State University",
    "BSIT Student",
    "Bookside",
    "Responsys",
    "OJT Organizer",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
