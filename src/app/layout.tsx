import type { Metadata } from "next";
import { Poppins, Outfit } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { assetPath } from "@/lib/assets";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Gifting Hub | Creating Memories Through Gifts",
  description:
    "Premium personalized gifts for birthdays, anniversaries, and every special occasion. Hampers, bouquets, frames, accessories & more.",
  keywords: [
    "gifts",
    "personalized gifts",
    "hampers",
    "bouquets",
    "The Gifting Hub",
    "premium gifting",
  ],
  icons: {
    icon: assetPath("/logo.png?v=2"),
    apple: assetPath("/logo.png?v=2"),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
