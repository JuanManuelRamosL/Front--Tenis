import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/navbar";

import { FavoritesProvider } from "@/lib/favorites-context";
import { Footer } from "@/components/Foter";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TennisPredictor - Predicciones Inteligentes de Tenis",
  description:
    "Predice resultados de partidos ATP con IA y encuentra las mejores apuestas de valor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="icon" href="/icono.png" type="image/png" />
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9907339864175563"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased min-h-screen bg-background">
        <FavoritesProvider>
          <div className="relative min-h-screen flex flex-col">
            {/* Background gradient effects */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
              <div className="absolute top-0 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
              <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[80px]" />
            </div>

            <Navbar />
            <main className="pt-16 flex-1">{children}</main>
            <Footer />
          </div>
        </FavoritesProvider>
        <Analytics />
      </body>
    </html>
  );
}