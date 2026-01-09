"use client";

import React, { useState } from 'react';
import { 
  FileCheck, CheckCircle2, XCircle, Clock, Calendar, 
  MapPin, User, ChevronDown, Filter, Search, MoreHorizontal, ArrowRight 
} from 'lucide-react';

// --- Dummy Data Pengajuan ---
const initialSubmissions = [
  {
    id: 1,
    student: { name: "Muhammad Farhan", nim: "130122001" },
    course: "Teori Peluang",
    classCode: "CSH2D3",
    type: "RESCHEDULE", // Tipe: Ganti Jadwal
    current: "Senin, 08:00 - 10:00",
    proposed: "Rabu, 13:00 - 15:00",
    reason: "Bentrok dengan jadwal lomba Hackathon tingkat nasional mewakili kampus.",
    status: "PENDING",
    date: "2026-01-19"
  },
  {
    id: 2,
    student: { name: "Sarah Amalia", nim: "130122045" },
    course: "Struktur Data",
    classCode: "CSG2H3",
    type: "EXCHANGE", // Tipe: Pindah Ruangan
    current: "GKU 0304",
    proposed: "TULT 0501",
    reason: "AC di ruangan GKU 0304 mati total, suasana tidak kondusif.",
    status: "PENDING",
    date: "2026-01-20"
  },
  {
    id: 3,
    student: { name: "Dimas Anggara", nim: "130122112" },
    course: "Sistem Basis Data",
    classCode: "CSH2G3",
    type: "RESCHEDULE",
    current: "Jumat, 08:00 - 10:00",
    proposed: "Jumat, 13:00 - 15:00",
    reason: "Ada urusan keluarga mendadak.",
    status: "REJECTED",
    date: "2026-01-15"
  },
  {
    id: 4,
    student: { name: "Citra Kirana", nim: "130122088" },
    course: "Teori Peluang",
    classCode: "CSH2D3",
    type: "RESCHEDULE",
    current: "Senin, 08:00 - 10:00",
    proposed: "Kamis, 10:00 - 12:00",
    reason: "Sakit (Surat Dokter terlampir).",
    status: "APPROVED",
    date: "2026-01-10"
  }
];

export default function PengajuanPage() {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [filterStatus, setFilterStatus] = useState("ALL"); // ALL, PENDING, APPROVED, REJECTED

  // Fungsi Handle Approve/Reject
  const handleAction = (id: number, newStatus: string) => {
    const updated = submissions.map(item => 
      item.id === id ? { ...item, status: newStatus } : item
    );
    setSubmissions(updated);
    
    // Simulasi Notifikasi
    alert(`Pengajuan berhasil diubah menjadi: ${newStatus}`);
  };

  // Filter Data
  const filteredData = submissions.filter(item => {
    if (filterStatus === "ALL") return true;
    return item.status === filterStatus;
  });

  // Statistik Sederhana
  const stats = {
    pending: submissions.filter(i => i.status === "PENDING").length,
    approved: submissions.filter(i => i.status === "APPROVED").length,
    total: submissions.length
  };

  return (
    <div className="p-8 w-full space-y-8 animate-in fade-in duration-500 pb-20">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 pb-6 gap-4">
        <div>
           <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Daftar Pengajuan Masuk</h1>
           <p className="text-lg text-gray-500">Kelola permintaan perubahan jadwal dan ruangan dari mahasiswa.</p>
        </div>
        
        {/* Quick Stats Widget */}
        <div className="flex gap-3">
            <div className="bg-white border border-gray-200 px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                    <Clock size={16} />
                </div>
                <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase block">Menunggu</span>
                    <span className="text-lg font-black text-gray-900">{stats.pending}</span>
                </div>
            </div>
            <div className="bg-white border border-gray-200 px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                    <FileCheck size={16} />
                </div>
                <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase block">Disetujui</span>
                    <span className="text-lg font-black text-gray-900">{stats.approved}</span>
                </div>
            </div>
        </div>
      </div>

      {/* 2. FILTER & SEARCH TOOLBAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Tabs Filter */}
          <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto">
              {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterStatus === status ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {status === 'ALL' ? 'Semua' : status === 'PENDING' ? 'Menunggu' : status === 'APPROVED' ? 'Disetujui' : 'Ditolak'}
                  </button>
              ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
              <input type="text" placeholder="Cari Nama / NIM..." className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all" />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
      </div>

      {/* 3. LIST CARD PENGAJUAN */}
      <div className="space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div 
              key={item.id} 
              className={`group bg-white border rounded-2xl p-6 transition-all hover:shadow-lg flex flex-col lg:flex-row gap-6 items-start
                ${item.status === 'PENDING' ? 'border-l-4 border-l-orange-500 border-gray-200' : 
                  item.status === 'APPROVED' ? 'border-l-4 border-l-green-500 border-gray-200 opacity-90' : 'border-l-4 border-l-gray-300 border-gray-200 opacity-75'}
              `}
            >
              
              {/* KOLOM 1: Identitas Mahasiswa & Matkul */}
              <div className="flex-1 min-w-[250px]">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-xs">
                        {item.student.name.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">{item.student.name}</h3>
                        <p className="text-xs text-gray-500 font-mono">{item.student.nim}</p>
                    </div>
                 </div>
                 
                 <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Mata Kuliah</p>
                    <p className="text-sm font-bold text-red-900 flex items-center gap-2">
                        {item.course}
                        <span className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[10px] text-gray-500 font-mono">{item.classCode}</span>
                    </p>
                 </div>
              </div>

              {/* KOLOM 2: Detail Pengajuan (Before -> After) */}
              <div className="flex-[2] w-full">
                  <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1
                         ${item.type === 'RESCHEDULE' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}
                      `}>
                         {item.type === 'RESCHEDULE' ? <Calendar size={12}/> : <MapPin size={12}/>}
                         {item.type === 'RESCHEDULE' ? 'Reschedule' : 'Pindah Ruangan'}
                      </span>
                      <span className="text-xs text-gray-400">Diajukan: {item.date}</span>
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="flex-1 text-center md:text-left">
                          <p className="text-[10px] text-gray-400 uppercase font-bold">Jadwal Awal</p>
                          <p className="text-sm font-semibold text-gray-600">{item.current}</p>
                      </div>
                      <ArrowRight size={16} className="text-gray-300 rotate-90 md:rotate-0" />
                      <div className="flex-1 text-center md:text-right">
                          <p className="text-[10px] text-gray-400 uppercase font-bold">Pengajuan Baru</p>
                          <p className="text-sm font-bold text-gray-900">{item.proposed}</p>
                      </div>
                  </div>

                  <div className="mt-3">
                      <p className="text-xs font-bold text-gray-400">Alasan:</p>
                      <p className="text-sm text-gray-600 italic">"{item.reason}"</p>
                  </div>
              </div>

              {/* KOLOM 3: Action Buttons */}
              <div className="w-full lg:w-auto flex lg:flex-col gap-2 justify-end">
                  
                  {item.status === 'PENDING' ? (
                    <>
                        <button 
                            onClick={() => handleAction(item.id, 'APPROVED')}
                            className="flex-1 lg:flex-none px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                        >
                            <CheckCircle2 size={16} /> Terima
                        </button>
                        <button 
                            onClick={() => handleAction(item.id, 'REJECTED')}
                            className="flex-1 lg:flex-none px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <XCircle size={16} /> Tolak
                        </button>
                    </>
                  ) : (
                    <div className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 w-full
                        ${item.status === 'APPROVED' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-gray-100 text-gray-500 border border-gray-200'}
                    `}>
                        {item.status === 'APPROVED' ? <CheckCircle2 size={16}/> : <XCircle size={16}/>}
                        {item.status === 'APPROVED' ? 'Disetujui' : 'Ditolak'}
                    </div>
                  )}

                  <button className="hidden lg:flex px-4 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors justify-center">
                     <MoreHorizontal size={20} />
                  </button>
              </div>

            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <FileCheck size={32} className="text-gray-300" />
              </div>
              <p className="text-gray-500 font-medium">Tidak ada data pengajuan dengan status ini.</p>
          </div>
        )}
      </div>

    </div>
  );
}