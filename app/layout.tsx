import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Document",
  description: "CSR / SSR / SSG / ISR demo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
