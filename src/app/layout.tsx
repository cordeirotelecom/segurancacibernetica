import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NotificationProvider } from "@/components/ui/notification-system";
import { ToastProvider } from "@/components/ui/toast-system";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CyberSec Pro - O Maior Portal de Cibersegurança do Mundo",
  description: "Análises de pentest profissionais, conteúdo atualizado sobre segurança da informação, guias de ISOs, relatórios especializados e muito mais.",
  keywords: "cibersegurança, pentest, segurança da informação, ISO 27001, análise de vulnerabilidades, relatórios de segurança",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased bg-gray-900 text-white`}>
        <ToastProvider>
          <NotificationProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </NotificationProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
