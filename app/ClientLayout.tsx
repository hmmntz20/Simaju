"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./layout/Sidebar";
import Navbar from "./layout/Navbar";
import AIAgentButton from "./layout/AIAgent";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Cek apakah user sedang berada di halaman Login
  // Jika path dimulai dengan "/Login", anggap itu halaman login
  const isLoginPage = pathname === "/Login" || pathname.startsWith("/Login/");

  // JIKA HALAMAN LOGIN: Tampilkan konten saja (Full Screen), tanpa Sidebar/Navbar
  if (isLoginPage) {
    return (
      <main className="min-h-screen w-full bg-white">
        {children}
      </main>
    );
  }

  // JIKA BUKAN LOGIN: Tampilkan Layout Dashboard (Sidebar + Navbar + Content)
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      
      {/* Sidebar Fixed di Kiri */}
      <Sidebar />

      {/* Wrapper Konten Utama */}
      <div className="flex-1 ml-72 flex flex-col relative transition-all duration-300">
        
        {/* Navbar Fixed di Atas */}
        <Navbar />

        {/* Main Content dengan Padding Top agar tidak tertutup Navbar */}
        <main className="p-4 md:p-8 min-h-[calc(100vh-80px)]">
          {children}
        </main>

        {/* Floating AI Button */}
        <AIAgentButton />
        
      </div>
    </div>
  );
}