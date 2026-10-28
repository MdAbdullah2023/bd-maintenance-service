import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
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
      <body className="min-h-screen flex flex-col bg-[#F8FAF7] text-brand-text font-sans antialiased selection:bg-brand-emerald selection:text-white relative">
        {/* Dynamic Global Ambient Glows & Mixed Background Effect (matching Hero) */}
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
          {/* Subtle multi-gradient mesh base */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_5%_0%,rgba(240,253,244,0.9),rgba(255,255,255,0)_60%),radial-gradient(ellipse_70%_70%_at_95%_10%,rgba(254,243,199,0.55),rgba(255,255,255,0)_50%),radial-gradient(ellipse_80%_80%_at_10%_55%,rgba(209,250,229,0.45),rgba(255,255,255,0)_50%),radial-gradient(ellipse_70%_70%_at_90%_85%,rgba(254,249,195,0.45),rgba(255,255,255,0)_50%)] bg-[#F8FAF7]" />

          {/* Soft ambient blur orbs */}
          <div className="absolute top-0 right-1/4 -mt-24 w-[480px] h-[480px] bg-amber-400/12 rounded-full blur-3xl" />
          <div className="absolute top-[20%] left-[-80px] w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute top-[50%] right-[-100px] w-[520px] h-[520px] bg-teal-400/10 rounded-full blur-3xl" />
          <div className="absolute top-[75%] left-[5%] w-[480px] h-[480px] bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-[15%] w-[480px] h-[480px] bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        {/* Sticky Polish Header */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-grow pb-16 md:pb-0">{children}</main>

        {/* Premium 4-Column Footer */}
        <Footer />

        {/* Floating WhatsApp Quick Contact Button */}
        <FloatingWhatsApp />

        {/* Modern Mobile App Bottom Navigation Bar */}
        <MobileBottomBar />
      </body>
    </html>
  );
}
