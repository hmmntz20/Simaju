"use client";

import React, {useState, useEffect} from 'react';
import Link from 'next/link';
import { coursesData } from '../lib/data';
import { History, ArrowRight, Calendar } from 'lucide-react';

export default function JadwalPage() {
  // 1. State untuk menyimpan tanggal yang dipilih (Format: YYYY-MM-DD)
  const [selectedDate, setSelectedDate] = useState('');

  // 2. Set Default Date ke Hari Ini saat component mount
  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0]; // Mendapatkan YYYY-MM-DD
    setSelectedDate(formattedDate);
  }, []);

  // 3. Helper: Mengubah Tanggal (YYYY-MM-DD) menjadi Nama Hari (Senin, Selasa, dll)
  const getDayName = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    // Pastikan menggunakan locale 'id-ID' untuk mendapatkan nama hari Indonesia
    return date.toLocaleDateString('id-ID', { weekday: 'long' }); 
  };

  // 4. Logic Filter Data
  const selectedDayName = getDayName(selectedDate);
  
  const filteredCourses = coursesData.filter((course) => {
    // Ambil kata pertama dari string waktu (misal: "Senin, 08:00..." -> "Senin")
    const courseDay = course.time.split(',')[0].trim();
    // Bandingkan dengan hari dari tanggal yang dipilih (Case insensitive)
    return courseDay.toLowerCase() === selectedDayName.toLowerCase();
  });
  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      
      {/* Banner */}
      <div className="border-l-4 border-red-900 bg-white p-6 shadow-sm rounded-r-lg">
        <h1 className="text-2xl font-bold text-gray-800">Jadwal Perkuliahan</h1>
        <p className="text-gray-500 mt-1">
          Semester Genap 2025/2026 - <span className="text-red-900 font-semibold">Reguler</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* KIRI: Filter Checkbox */}
        <div className="w-full md:w-auto">
            <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl border border-gray-200 shadow-sm hover:border-gray-300 transition-colors h-full group focus-within:border-red-900 focus-within:ring-1 focus-within:ring-red-900/20">
                <Calendar size={18} className="text-gray-400 group-focus-within:text-red-900 transition-colors" />
                <div className="flex flex-col">
                   <label htmlFor="dateFilter" className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-1">Pilih Tanggal</label>
                   <input 
                        type="date" 
                        id="dateFilter"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="text-sm font-bold text-gray-700 focus:outline-none bg-transparent cursor-pointer p-0 leading-none" 
                    />
                </div>
                {/* Indikator Hari */}
                <span className="ml-2 text-xs font-bold text-red-900 bg-red-50 px-2 py-1 rounded">
                   {selectedDayName || '-'}
                </span>
            </div>
        </div>

        {/* KANAN: Tombol Riwayat (Style Abu-abu Simetris) */}
        <div className="w-full md:w-auto">
             <Link href="/Jadwal/RiwayatPerubahan" className="block w-full">
                <button className="w-full flex items-center justify-center gap-3 bg-white px-5 py-3 rounded-xl border border-gray-200 shadow-sm text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition-all group">
                    <History size={18} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                    <span>Riwayat Perubahan</span>
                    <ArrowRight size={16} className="text-gray-300 group-hover:text-gray-900 group-hover:translate-x-1 transition-transform" />
                </button>
             </Link>
        </div>

      </div>

      {/* Grid Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coursesData.map((course) => (
          <Link href={`/Jadwal/${course.slug}`} key={course.id} className="block group h-full">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-red-900 transition-all duration-300 h-full flex flex-col relative">
              
              {/* Status Badge */}
              <div className="absolute top-3 right-3 z-10">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${course.status === 'ON-SITE' ? 'bg-white text-black border-black' : 'bg-red-900 text-white border-red-900'}`}>
                    {course.status}
                </span>
              </div>

              {/* Card Header (Image Placeholder) */}
              <div className="h-32 bg-gray-100 relative group-hover:bg-red-50 transition-colors flex items-center justify-center">
                  <div className="text-center">
                      <p className="text-3xl font-black text-gray-200 group-hover:text-red-200 transition-colors">{course.code}</p>
                  </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4">
                    <p className="text-xs font-bold text-red-900 tracking-wider mb-1">{course.sks} SKS</p>
                    <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-red-900 transition-colors">{course.name}</h3>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <span>🕒 {course.time.split(',')[0]}</span>
                        </div>
                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-xs">{course.room.split('||')[0]}</span>
                    </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}