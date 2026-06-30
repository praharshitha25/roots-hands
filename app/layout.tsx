import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Craftlo",
  description: "Social commerce for traditional Indian artisans",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

