import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout"; // <--- Import Wrapper Baru

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SIMAJU - Telkom University",
  description: "Sistem Informasi Manajemen Jadwal Mahasiswa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {/* Gunakan ClientLayout untuk membungkus konten */}
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}