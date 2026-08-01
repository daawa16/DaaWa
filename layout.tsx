import type { Metadata } from "next";
import {
  Cairo,
  Cormorant_Garamond,
  Aref_Ruqaa,
} from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-body",
});

const quote = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-quote",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["700"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "Luxury Cinematic Wedding Invitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${quote.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-[#FAF6F0] antialiased">
        {children}
      </body>
    </html>
  );
}
