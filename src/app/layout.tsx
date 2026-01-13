import type { Metadata } from "next";
import "./globals.css";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Inter, Lora } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Racematic Solutions | Multidisciplinary Engineering Firm",
  description: "High-end engineering solutions for Pharma, Chemical, Petrochemical, and Oil & Gas industries.",
  icons: {
    icon: '/images/logos/racematic/racematiclogo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lora.variable} antialiased font-body`}>
        <ErrorReporter />
        {children}
      </body>
    </html>
  );
}
