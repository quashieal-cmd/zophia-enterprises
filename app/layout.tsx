import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zophia Enterprises — AI-Powered Intelligence",
  description:
    "Zophia Enterprises builds AI-powered intelligence tools for the modern enterprise. Flagship product: Zophia Project Intelligence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="min-h-screen bg-[#08080A] text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
