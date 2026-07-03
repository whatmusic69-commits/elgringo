import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "El Gringo Country Store | American & Mexican Food Store in Latvia",
  description:
    "Authentic American and Mexican snacks, drinks, sauces and food products with delivery across Latvia.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-icon.png"
  },
  openGraph: {
    title: "El Gringo Country Store | American & Mexican Food Store in Latvia",
    description:
      "Authentic American and Mexican snacks, drinks, sauces and food products with delivery across Latvia.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lv">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
