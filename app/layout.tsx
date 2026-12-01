import type { Metadata } from "next";
import { Fraunces, Noto_Sans_Devanagari, Noto_Sans_Telugu, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";
import AssistantWidget from "@/components/assistant/AssistantWidget";
import LanguageSync from "@/components/LanguageSync";
import PageBackButton from "@/components/PageBackButton";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: BRAND.name,
  description: BRAND.tagline,
};

// Landing-page fonts: exposed as CSS variables here, applied only under .landing (see globals.css).
const display = Fraunces({ subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"], display: "swap", variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-body" });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], weight: ["500", "700"], display: "swap", variable: "--font-te", preload: false });
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["500", "700"], display: "swap", variable: "--font-hi", preload: false });

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${telugu.variable} ${hindi.variable}`}>
      <head>
        <meta charSet="utf-8" />
        {/* Telugu/Hindi fonts load in the browser, so the build never depends on fetching Google Fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&display=swap" />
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
