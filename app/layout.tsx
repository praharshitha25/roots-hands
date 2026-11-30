import type { Metadata } from "next";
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

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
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

