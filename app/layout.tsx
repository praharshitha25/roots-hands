import type { Metadata } from "next";
import "./globals.css";
import AuthGuard from "@/components/AuthGuard";
import AiChatWidget from "@/components/AiChatWidget";
import PageBackButton from "@/components/PageBackButton";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Artisan Connect",
  description: "Social commerce for traditional Indian artisans",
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
        <AuthProvider>
          <AuthGuard>
            <PageBackButton />
            {children}
            <AiChatWidget />
          </AuthGuard>
        </AuthProvider>
      </body>
    </html>
  );
}

