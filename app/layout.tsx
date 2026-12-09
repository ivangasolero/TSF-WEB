import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trading Sin Fronteras | Formación de Operadores de Mercado",
  description: "Centro de formación de operadores de mercado. Formación progresiva, práctica, tecnología aplicada y acompañamiento.",
  metadataBase: new URL("https://tsf-admisiones.vercel.app"),
  openGraph: {
    title: "Trading Sin Fronteras | Centro de Formación",
    description: "Formación profesional para comprender, analizar y operar los mercados financieros.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}<Analytics /></body>
    </html>
  );
}