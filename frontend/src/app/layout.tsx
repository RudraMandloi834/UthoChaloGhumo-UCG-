import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingBottomNav } from "@/components/layout/FloatingBottomNav";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UthoChaloGhumo (UCG) — Search Mat Karo. Bas Utho, Chalo, Ghumo!",
  description:
    "Discover thoughtful Indian travel destinations, mood-based escapes, weekend getaways, stays, and local food spots with UthoChaloGhumo.",
  keywords: [
    "UthoChaloGhumo",
    "UCG",
    "India travel discovery",
    "weekend getaways India",
    "trip planner",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ucg-ivory text-ucg-charcoal">
        {children}
        <FloatingBottomNav />
      </body>
    </html>
  );
}
