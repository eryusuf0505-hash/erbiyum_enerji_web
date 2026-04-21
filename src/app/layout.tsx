import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Erbiyum Enerji | Güneş Enerjisi ve EV Şarj Sistemleri",
  description: "Erbiyum Enerji, güneş enerjisi sistemleri, solar panel kurulumu ve elektrikli araç şarj istasyonları alanında yenilikçi ve profesyonel çözümler sunar.",
  keywords: ["güneş enerjisi", "solar panel", "EV şarj istasyonu", "elektrik taahhüt", "erbiyum enerji"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
