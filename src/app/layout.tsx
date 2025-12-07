// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naturals Club - Consultoria individualizada de dieta e treino",
  description:
    "Consultoria personalizada em nutrição e treinamento físico para alcançar seus objetivos de saúde e bem-estar.",
  icons: {
    icon: "/hero/symbol.png",
    shortcut: "/hero/symbol.png",
    apple: "/hero/symbol.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Ignora diferenças de atributos injetados por extensões durante a hidratação
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
