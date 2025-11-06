import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import DemoWarning from "@/components/demo/DemoWarning";

export const metadata: Metadata = {
  title: "Podjetnik Connect",
  description: "Frontend demo - Networking platform for Slovenian entrepreneurs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sl">
      <body className="antialiased bg-gray-50">
        <Header />
        <DemoWarning />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
