import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MathApp | Calcule com clareza", description: "Calculadoras gratuitas e transparentes para decisões financeiras, trabalhistas, veículos e utilidades.", metadataBase: new URL("https://mathapp.example") };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
