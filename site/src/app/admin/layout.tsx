import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  title: "Back-office SB Prom",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="fr" className={`${archivo.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
