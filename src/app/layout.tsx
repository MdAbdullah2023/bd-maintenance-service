import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { constructMetadata, buildLocalBusinessSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = constructMetadata();

export const viewport: Viewport = {
  themeColor: "#10233F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = buildLocalBusinessSchema();

  return (
    <html lang="bn">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-emerald selection:text-white">
        {/* Sticky Polish Header */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-grow md:pb-0 pb-16">{children}</main>

        {/* Premium 4-Column Footer */}
        <Footer />

        {/* Floating WhatsApp Quick Contact Button */}
        <FloatingWhatsApp />

        {/* Fixed Mobile Bottom Action Bar */}
        <MobileBottomBar />
      </body>
    </html>
  );
}
