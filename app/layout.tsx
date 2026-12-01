import type { Metadata } from "next";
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

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        {/* Telugu/Hindi fonts load in the browser, so the build never depends on fetching Google Fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&display=swap" />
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
