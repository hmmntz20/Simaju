"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, CalendarDays, BookOpen, Users, Calendar, LogOut, Clock,
  FileCheck, PlusCircle, Trash2, UserCog, MoreVertical, ChevronRight, GraduationCap
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const formatDate = (date: Date) => date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  // Komponen Item Navigasi (Style Baru: Rounded Pill)
  const NavItem = ({ label, icon, href }: { label: string, icon: React.ReactNode, href: string }) => {
    const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

    return (
      <Link 
        href={href}
        className={`group flex items-center justify-between px-4 py-3 mx-3 rounded-xl text-sm font-medium transition-all duration-200
          ${isActive 
            ? 'bg-red-900 text-white shadow-md shadow-red-200' 
            : 'text-gray-500 hover:bg-red-50 hover:text-red-900'
          }
        `}
      >
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-red-900'} transition-colors`}>
            {icon}
          </div>
          <span>{label}</span>
        </div>
        
        {/* Panah kecil jika aktif (Opsional) */}
        {isActive && <ChevronRight size={14} className="text-red-200" />}
      </Link>
    );
  };

  return (
    <aside className="w-72 px-1 bg-white border-r border-gray-100 flex flex-col fixed h-full z-50 transition-all duration-300">
      
      {/* 1. Header Logo */}
      <div className="h-20 flex-shrink-0 flex items-center px-6 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-900 to-red-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-200">
             <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-gray-900 leading-none">SIMAJU</h1>
            <span className="text-[10px] text-gray-400 font-semibold tracking-widest">TELKOM UNIVERSITY</span>
          </div>
        </div>
      </div>

      {/* Scrollable Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-6 pb-6">
        
        {/* 2. Widget Jam (Redesign: Minimalis Card) */}
        <div className="px-4">
          <div className="bg-gray-900 rounded-2xl p-5 text-white shadow-xl relative overflow-hidden group">
            {/* Background decoration */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-600 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            
            <div className="relative z-10 flex flex-col">
               <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-800 px-2 py-0.5 rounded-md">Live</span>
                  <Clock size={16} className="text-red-400" />
               </div>
               <h2 className="text-4xl font-bold tracking-tighter text-white">{formatTime(time)}</h2>
               <p className="text-xs text-gray-400 font-medium mt-1">{formatDate(time)}</p>
            </div>
          </div>
        </div>

        {/* 3. MENU NAVIGASI */}
        
        {/* MAIN MENU */}
        <div className="space-y-1">
          <p className="px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Main Menu</p>
          <NavItem label="Dashboard" icon={<LayoutDashboard size={18}/>} href="/" />
          <NavItem label="Jadwal Kuliah" icon={<CalendarDays size={18}/>} href="/Jadwal" />
          <NavItem label="Daftar Tugas" icon={<BookOpen size={18}/>} href="/Tugas" />
          <NavItem label="Organisasi" icon={<Users size={18}/>} href="/Organisasi" />
          <NavItem label="Event Kampus" icon={<Calendar size={18}/>} href="/Event" />
        </div>

        {/* MENU DOSEN */}
        <div className="space-y-1">
          <p className="px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 mt-2">Dosen Area</p>
           <NavItem label="List Pengajuan" icon={<FileCheck size={18}/>} href="/Pengajuan" />
        </div>

        {/* MENU OPERATOR */}
        <div className="space-y-1">
          <p className="px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 mt-2">Admin Tools</p>
           <NavItem label="Tambah Jadwal" icon={<PlusCircle size={18}/>} href="/TambahJadwal" />
           <NavItem label="Hapus Jadwal" icon={<Trash2 size={18}/>} href="/HapusJadwal" />
           <NavItem label="Kelola User" icon={<UserCog size={18}/>} href="/EditUser" />
        </div>
      </div>

      {/* 4. Footer User Profile (Redesign) */}
      <div className="p-4 border-t border-gray-100 bg-white">
        <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all cursor-pointer group">
          {/* Avatar Placeholder */}
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-900 font-bold text-sm">
            AD
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">Admin User</p>
            <p className="text-xs text-gray-500 truncate">admin@telkom.ac.id</p>
          </div>

              <div className="text-gray-400 hover:text-red-900">
                <Link href="/Login" className="text-gray-400 hover:text-red-900 transition-colors" title="Logout">
                  <LogOut size={18} />
                </Link>
              </div>
        </div>
        <p className="text-center text-[10px] text-gray-300 mt-3 font-mono">v2.0 SIMAJU</p>
      </div>
    </aside>
  );
}