"use client";

import React, { useState } from 'react';
import { 
  Clock, CheckCircle2, XCircle, Calendar, MapPin, 
  ArrowRight, FileText, ChevronLeft, Filter 
} from 'lucide-react';
import Link from 'next/link';

// Dummy Data Riwayat Pengajuan Mahasiswa
const historyData = [
  {
    id: 1,
    course: "Teori Peluang",
    code: "CSH2D3",
    type: "RESCHEDULE", // Tipe: Ganti Jadwal
    oldSchedule: "Senin, 08:00 - 10:00",
    newSchedule: "Rabu, 13:00 - 15:00",
    reason: "Bentrok dengan jadwal lomba Hackathon tingkat nasional.",
    status: "PENDING", // Menunggu
    dateSubmitted: "19 Jan 2026",
    lecturer: "Dr. Budi Santoso"
  },
  {
    id: 2,
    course: "Struktur Data",
    code: "CSG2H3",
    type: "EXCHANGE", // Tipe: Pindah Ruangan
    oldSchedule: "GKU 0304",
    newSchedule: "TULT 0501",
    reason: "AC ruangan mati total, tidak kondusif.",
    status: "APPROVED", // Disetujui
    dateSubmitted: "10 Jan 2026",
    lecturer: "Siti Aminah, M.T."
  },
  {
    id: 3,
    course: "Sistem Basis Data",
    code: "CSH2G3",
    type: "RESCHEDULE",
    oldSchedule: "Jumat, 08:00 - 10:00",
    newSchedule: "Jumat, 13:00 - 15:00",
    reason: "Ada urusan keluarga mendadak.",
    status: "REJECTED", // Ditolak
    dateSubmitted: "05 Jan 2026",
    lecturer: "Dr. Eko Kurniawan",
    feedback: "Jadwal pengganti bentrok dengan rapat prodi." // Feedback Dosen
  }
];

export default function RiwayatPerubahanPage() {
  const [filter, setFilter] = useState('ALL');

  const filteredHistory = historyData.filter(item => {
    if (filter === 'ALL') return true;
    return item.status === filter;
  });

  return (
    <div className="p-8 w-full space-y-8 animate-in fade-in duration-500 pb-20">
      
      {/* 1. HEADER & BACK BUTTON */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-200 pb-6">
         <div>
            <Link href="/Jadwal" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-red-900 mb-2 transition-colors">
               <ChevronLeft size={16} /> Kembali ke Jadwal
            </Link>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Riwayat Pengajuan</h1>
            <p className="text-gray-500 mt-1">Pantau status persetujuan perubahan jadwal kuliah Anda.</p>
         </div>
      </div>

      {/* 2. FILTER TABS */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl w-fit">
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((status) => (
             <button
               key={status}
               onClick={() => setFilter(status)}
               className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2
                 ${filter === status 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                 }
               `}
             >
               {status === 'ALL' ? 'Semua' : status === 'PENDING' ? 'Menunggu' : status === 'APPROVED' ? 'Disetujui' : 'Ditolak'}
             </button>
          ))}
      </div>

      {/* 3. LIST DATA */}
      <div className="space-y-4">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => (
            <div 
              key={item.id} 
              className={`bg-white border rounded-2xl p-6 transition-all hover:shadow-md flex flex-col lg:flex-row gap-6 items-start
                 ${item.status === 'PENDING' ? 'border-l-4 border-l-orange-400 border-gray-200' : 
                   item.status === 'APPROVED' ? 'border-l-4 border-l-green-500 border-gray-200' : 'border-l-4 border-l-red-500 border-gray-200 opacity-80'}
              `}
            >
              
              {/* Kolom Kiri: Status & Matkul */}
              <div className="flex-1 min-w-[200px]">
                 {/* Status Badge */}
                 <div className="mb-3">
                    {item.status === 'PENDING' && (
                       <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold border border-orange-100">
                          <Clock size={12} /> Menunggu Persetujuan
                       </span>
                    )}
                    {item.status === 'APPROVED' && (
                       <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold border border-green-100">
                          <CheckCircle2 size={12} /> Disetujui
                       </span>
                    )}
                    {item.status === 'REJECTED' && (
                       <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold border border-red-100">
                          <XCircle size={12} /> Ditolak
                       </span>
                    )}
                 </div>

                 <h3 className="text-xl font-bold text-gray-900">{item.course}</h3>
                 <p className="text-sm text-gray-500 font-mono mt-0.5">{item.code}</p>
                 <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2 rounded-lg w-fit">
                    <span className="font-bold">Dosen Wali:</span> {item.lecturer}
                 </div>
              </div>

              {/* Kolom Tengah: Detail Perubahan */}
              <div className="flex-[2] w-full bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
                         ${item.type === 'RESCHEDULE' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}
                      `}>
                         {item.type === 'RESCHEDULE' ? <Calendar size={12}/> : <MapPin size={12}/>}
                         {item.type === 'RESCHEDULE' ? 'Perubahan Waktu' : 'Perubahan Ruangan'}
                      </span>
                      <span className="text-xs text-gray-400">Diajukan: {item.dateSubmitted}</span>
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-4">
                      <div className="flex-1 text-center md:text-left">
                          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Sebelumnya</p>
                          <p className="text-sm font-semibold text-gray-600 line-through decoration-red-400">{item.oldSchedule}</p>
                      </div>
                      <ArrowRight size={16} className="text-gray-300 rotate-90 md:rotate-0" />
                      <div className="flex-1 text-center md:text-right">
                          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Pengajuan Baru</p>
                          <p className="text-sm font-bold text-gray-900">{item.newSchedule}</p>
                      </div>
                  </div>
              </div>

              {/* Kolom Kanan: Alasan / Feedback */}
              <div className="flex-1 min-w-[200px] flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
                 <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase">Alasan Anda</p>
                    <p className="text-sm text-gray-600 italic">"{item.reason}"</p>
                 </div>

                 {item.status === 'REJECTED' && item.feedback && (
                    <div className="mt-4 bg-red-50 p-3 rounded-lg border border-red-100">
                        <p className="text-xs font-bold text-red-800 uppercase mb-1">Catatan Dosen</p>
                        <p className="text-xs text-red-600">"{item.feedback}"</p>
                    </div>
                 )}
              </div>

            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50 border border-dashed border-gray-200 rounded-2xl">
              <FileText size={40} className="text-gray-300 mb-3" />
              <p className="text-gray-500 font-medium">Belum ada riwayat pengajuan.</p>
          </div>
        )}
      </div>

    </div>
  );
}