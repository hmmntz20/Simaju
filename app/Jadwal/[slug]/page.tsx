"use client";

import React, { useState } from 'react';
import { AlertTriangle, MessageSquare, Clock, MapPin, User, Book, FileText, Info, Calendar } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { coursesData } from '@/app/lib/data';
import Link from 'next/link';

export default function DetailPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('DESKRIPSI');

  const course = coursesData.find((c) => c.slug === params.slug);

  if (!course) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <h2 className="text-2xl font-bold text-gray-800">Mata Kuliah Tidak Ditemukan</h2>
            <button onClick={() => router.back()} className="mt-4 text-red-900 underline">Kembali</button>
        </div>
    );
  }

  return (
    // 1. Layout Container: Full width, Padding 8
    <div className="w-full p-8 space-y-8 animate-in fade-in duration-500">
      
      {/* 2. HEADER SECTION: Judul & Identitas */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm relative overflow-hidden">
        {/* Dekorasi Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-bl-full -z-0 opacity-50"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
               <span className="px-3 py-1 rounded-full bg-red-100 text-red-900 text-xs font-bold uppercase tracking-wider border border-red-200">
                  Mata Kuliah Wajib
               </span>
               <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${course.status === 'ON-SITE' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-blue-100 text-blue-800 border-blue-200'}`}>
                  {course.status}
               </span>
            </div>
            
            <div>
               <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">{course.name}</h1>
               <p className="text-lg text-gray-500 font-medium">Kode Matkul: <span className="font-mono text-gray-900 font-bold">{course.code}</span></p>
            </div>
          </div>

          {/* Nilai Badge */}
          <div className="flex flex-col items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm min-w-[120px]">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Nilai Saat Ini</span>
             <div className="text-6xl font-black text-red-900">{course.grade}</div>
          </div>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: 3 Cards Grid (Detail, Dosen, Stats) */}
      {/* grid-cols-3 akan membuat mereka sejajar. Default behavior grid adalah stretch height */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CARD 1: DETAIL PERKULIAHAN */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <Info size={18} className="text-red-900" /> 
                    DETAIL PERKULIAHAN
                </h3>
            </div>
            {/* flex-1 agar konten mengisi ruang tersisa */}
            <div className="p-0 flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex items-center p-5 border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mr-4">
                            <Clock size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Waktu</p>
                            <p className="font-semibold text-gray-900">{course.time}</p>
                        </div>
                    </div>

                    <div className="flex items-center p-5 border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 mr-4">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Ruangan</p>
                            <p className="font-semibold text-gray-900">{course.room}</p>
                        </div>
                    </div>

                    <div className="flex items-center p-5">
                        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mr-4">
                            <Book size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Beban Studi</p>
                            <p className="font-semibold text-gray-900">{course.sks} SKS</p>
                        </div>
                    </div>
                </div>
                
                {/* Tombol Action di bawah */}
                <div className="p-5 bg-gray-50/50 mt-auto">
                    {/* BUNGKUS BUTTON DENGAN LINK */}
                    <Link href={`/Jadwal/${course.slug}/ubah-jadwal`}> 
                        <button className="w-full py-2.5 bg-white border border-red-200 text-red-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-900 hover:text-white transition-all shadow-sm text-sm">
                            <AlertTriangle size={16} />
                            Ajukan Perubahan
                        </button>
                    </Link>
                </div>
            </div>
        </div>

        {/* CARD 2: IDENTITAS DOSEN */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm text-center relative overflow-hidden group flex flex-col items-center justify-center h-full">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-50 to-white -z-0"></div>
            
            <div className={`w-24 h-24 mx-auto rounded-full ${course.lecturer.avatar_color} border-4 border-white shadow-lg flex items-center justify-center text-3xl font-bold text-gray-700 relative z-10 mb-4 group-hover:scale-105 transition-transform`}>
                {course.lecturer.code}
            </div>
            
            <h4 className="font-bold text-xl text-gray-900 relative z-10">{course.lecturer.name}</h4>
            <p className="text-sm text-gray-500 font-mono mt-1 mb-6 bg-gray-100 inline-block px-3 py-1 rounded-full relative z-10">NIP: {course.lecturer.nip}</p>

            <button className="py-2.5 px-6 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition flex items-center justify-center gap-2 shadow-lg shadow-gray-200 text-sm w-full relative z-10">
                <MessageSquare size={16} /> Hubungi Dosen
            </button>
        </div>

        {/* CARD 3: STATISTIK KEHADIRAN */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full">
            <div>
                <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                    <User size={18} className="text-gray-400"/> STATISTIK KEHADIRAN
                </h4>
                
                <div className="text-center py-4">
                    <span className="text-6xl font-black text-green-600">90%</span>
                    <p className="text-sm text-gray-400 font-medium mt-2">Total Kehadiran Masuk</p>
                </div>
            </div>

            <div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div className="absolute top-0 left-0 h-full bg-green-500 w-[90%] rounded-full"></div>
                </div>

                <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wide bg-gray-50 p-3 rounded-lg">
                    <span>Min: 75%</span>
                    <span className="text-green-600">Status: Aman</span>
                </div>
            </div>
        </div>

      </div>

      {/* 4. BOTTOM SECTION: Tabs Content (Memanjang ke kanan) */}
      <div className="w-full">
          {/* Tab Headers */}
          <div className="flex gap-2 border-b border-gray-200 mb-0">
              {['DESKRIPSI', `MATERI (${course.materials.length})`, `TUGAS (${course.tasks.length})`].map((tab) => (
                  <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-8 py-4 text-sm font-bold transition-all rounded-t-xl relative -mb-[1px]
                          ${activeTab === tab 
                              ? 'bg-white text-red-900 border border-gray-200 border-b-white z-10' 
                              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50 bg-transparent border-transparent'}
                      `}
                  >
                      {tab}
                  </button>
              ))}
          </div>
          
          {/* Tab Body */}
          <div className="bg-white border border-gray-200 p-8 rounded-b-2xl rounded-tr-2xl shadow-sm min-h-[300px]">
              {activeTab === 'DESKRIPSI' && (
                  <div className="animate-in fade-in duration-300">
                      <h4 className="font-bold text-gray-900 mb-4 text-lg">Tentang Mata Kuliah</h4>
                      <p className="text-gray-600 leading-relaxed text-justify text-base">
                          {course.description}
                      </p>
                  </div>
              )}
              
              {activeTab.startsWith('MATERI') && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                      {course.materials.length > 0 ? course.materials.map((mat, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 cursor-pointer group transition-all">
                              <div className="bg-blue-100 text-blue-600 p-3 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                  <FileText size={20} />
                              </div>
                              <span className="font-medium text-gray-700 group-hover:text-blue-900 text-base">{mat}</span>
                          </div>
                      )) : <p className="text-gray-400 italic text-center py-8">Belum ada materi yang diunggah.</p>}
                  </div>
              )}

              {activeTab.startsWith('TUGAS') && (
                   <div className="space-y-4 animate-in fade-in duration-300">
                      {course.tasks.length > 0 ? course.tasks.map((task, idx) => (
                          <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl border-l-4 border-red-900 bg-gray-50 hover:shadow-md transition-all">
                              <div className="mb-3 md:mb-0">
                                  <h5 className="font-bold text-gray-900 text-lg">{task.title}</h5>
                                  <div className="flex items-center gap-2 mt-1 text-red-600 font-medium text-sm">
                                      <Calendar size={14} />
                                      <span>Deadline: {task.deadline}</span>
                                  </div>
                              </div>
                              <button className="px-5 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-800 hover:text-white transition-colors">
                                  Lihat Detail
                              </button>
                          </div>
                      )) : <p className="text-gray-400 italic text-center py-8">Tidak ada tugas aktif.</p>}
                   </div>
              )}
          </div>
      </div>

    </div>
  );
}