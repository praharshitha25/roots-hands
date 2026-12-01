import type { Metadata } from "next";
import { Fraunces, Noto_Sans_Devanagari, Noto_Sans_Telugu, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";
import AiChatWidget from "@/components/AiChatWidget";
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
      </head>
      <body>
        <LanguageProvider>
        <AuthProvider>
          <AuthGuard>
            <PageBackButton />
            {children}
            <AiChatWidget />
          </AuthGuard>
        </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

