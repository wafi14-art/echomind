import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EcoMind - The Future of Sustainability AI",
  description: "EcoMind is the premier AI platform for environmental impact analysis.",
};

import AmbientBackground from "@/components/AmbientBackground";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

import { AuthProvider } from "@/lib/auth/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased font-sans">
        <AuthProvider>
          <LanguageProvider>
            <AmbientBackground />
            {children}
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
