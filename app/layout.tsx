// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google"; // 1. Import Google Font
import "./globals.css";

// Your existing local font
const divan = localFont({
  src: "./fonts/Divan-Black.ttf",
  variable: "--font-divan",
  display: "swap",
});

// 2. Configure the English Font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Salary Calculator",
  description: "USD Salary Calculator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${divan.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
