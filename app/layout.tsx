import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "./components/Navbar";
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
  title: "KOMIRK Logistics & Investment Company (KLIC)",
  description:
    "Integrated supply chain solutions and strategic capital deployment across Africa and global markets. Reliable logistics, smart investments, one calm horizon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B2D4D] font-sans selection:bg-[#C9A23F]/25 selection:text-[#0B2D4D]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
