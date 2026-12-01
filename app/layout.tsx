import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";
import AssistantWidget from "@/components/assistant/AssistantWidget";
import LanguageSync from "@/components/LanguageSync";
import PageBackButton from "@/components/PageBackButton";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { BRAND } from "@/lib/brand";

// Script fonts, applied when <html lang> is te / hi (see globals.css). Only the Telugu / Devanagari
// ranges are included, so Latin text keeps the existing fonts.
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-te", preload: false });
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-hi", preload: false });

export const metadata: Metadata = {
  title: BRAND.name,
  description: BRAND.tagline,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${telugu.variable} ${hindi.variable}`}>
      <head>
        <meta charSet="utf-8" />
      </head>
      <body>
        <LanguageProvider>
        <AuthProvider>
          <LanguageSync />
          <AuthGuard>
            <PageBackButton />
            {children}
            <AssistantWidget />
          </AuthGuard>
        </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
