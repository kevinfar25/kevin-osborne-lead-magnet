import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Luminwise | Expert Software Reviews & Business Recommendations",
  description: "Find the perfect software for your business. Expert reviews, comparisons, and personalized recommendations backed by in-depth analysis.",
  icons: {
    icon: "/images/luminwise-logo.webp",
    shortcut: "/images/luminwise-logo.webp",
    apple: "/images/luminwise-logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jakarta.variable} ${jetbrains.variable} font-sans antialiased bg-[#07070a]`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
