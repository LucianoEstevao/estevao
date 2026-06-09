import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ToolFood - Peças e Ferramentas",
  description: "O iFood das ferramentas e peças",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} min-h-screen bg-gray-50 pb-20 overflow-x-hidden`}>
        <div className="mx-auto max-w-md min-h-screen bg-white shadow-xl relative overflow-hidden">
          <Header />
          <main className="pb-16">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
