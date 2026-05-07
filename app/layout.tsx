import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Estia — Infraestructura conversacional con IA para inmobiliarias",
  description:
    "Capa de operaciones comerciales con IA, integrada con Tokko Broker CRM y ManyChat. Automatiza ventas inmobiliarias en WhatsApp e Instagram: captura, califica y transfiere leads en tiempo real.",
};

export const viewport: Viewport = {
  themeColor: "#070809",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans bg-ink-950 text-white/90 selection:bg-emerald-glow/30">
        <BackgroundFX />
        <div className="noise-layer-coarse" />
        <div className="noise-layer-tint" />
        <div className="noise-layer" />
        <div className="vignette" />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
