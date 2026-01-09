"use client";

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { coursesData } from '@/app/lib/data';
import { Calendar, Clock, MapPin, AlertCircle, Save, CheckCircle2, ArrowRight } from 'lucide-react';

export default function UbahJadwalPage() {
  const params = useParams();
  const router = useRouter();
  
  // State form
  const [formData, setFormData] = useState({
    newDate: '',
    newTimeStart: '',
    newTimeEnd: '',
    reason: '',
    type: 'reschedule' // reschedule | exchange
  });

  const course = coursesData.find((c) => c.slug === params.slug);

  if (!course) return <div className="p-8 text-center">Data mata kuliah tidak ditemukan.</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Permintaan perubahan jadwal untuk ${course.name} berhasil dikirim!`);
    router.push(`/Jadwal/${params.slug}`);
  };

  return (
    // Container utama FULL WIDTH tanpa batasan max-w-4xl yang sempit
    <div className="p-8 w-full space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 pb-6 gap-4">
        <div>
           <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Formulir Perubahan Jadwal</h1>
           <p className="text-lg text-gray-500">Ajukan perubahan waktu atau ruangan kepada Dosen Wali.</p>
        </div>
        
        {/* NFR-10 Alert dalam bentuk Badge */}
        <div className="bg-yellow-50 text-yellow-800 px-4 py-2 rounded-lg border border-yellow-200 text-sm font-medium flex items-center gap-2">
           <AlertCircle size={18} />
           <span>Kuota Harian: 3/3 Kesempatan Tersisa</span>
        </div>
      </div>

      {/* 2. CARD UTAMA (MENYATU & FULL WIDTH) */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
         
         {/* Bagian A: Informasi Mata Kuliah (Header Card) */}
         <div className="bg-gray-50 p-8 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
               <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Mata Kuliah</span>
               <h2 className="text-2xl font-black text-red-900">{course.name}</h2>
               <div className="flex items-center gap-2 mt-1">
                  <span className="bg-white border border-gray-200 px-2 py-0.5 rounded text-xs font-mono font-bold text-gray-600">{course.code}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm font-medium text-gray-600">{course.lecturer.name}</span>
               </div>
            </div>

            {/* Current Schedule Info Blocks */}
            <div className="flex flex-wrap gap-4 lg:gap-8">
               <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 shadow-sm min-w-[180px]">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                     <Clock size={20} />
                  </div>
                  <div>
                     <span className="text-[10px] font-bold text-gray-400 uppercase block">Jadwal Saat Ini</span>
                     <span className="text-sm font-bold text-gray-800">{course.time}</span>
                  </div>
               </div>
               
               <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 shadow-sm min-w-[180px]">
                  <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                     <MapPin size={20} />
                  </div>
                  <div>
                     <span className="text-[10px] font-bold text-gray-400 uppercase block">Ruangan</span>
                     <span className="text-sm font-bold text-gray-800">{course.room}</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Bagian B: Form Input (Body Card) */}
         <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
               
               {/* Step 1: Pilih Jenis Perubahan */}
               <div>
                  <label className="text-sm font-bold text-gray-900 mb-4 block uppercase tracking-wide">1. Pilih Jenis Perubahan</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div 
                        onClick={() => setFormData({...formData, type: 'reschedule'})}
                        className={`cursor-pointer p-5 rounded-xl border-2 transition-all flex items-center justify-between group
                           ${formData.type === 'reschedule' ? 'border-red-900 bg-red-50' : 'border-gray-100 hover:border-red-200 hover:bg-gray-50'}
                        `}
                     >
                        <div className="flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${formData.type === 'reschedule' ? 'bg-red-900 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-white'}`}>
                              <Calendar size={24} />
                           </div>
                           <div>
                              <h3 className={`font-bold text-lg ${formData.type === 'reschedule' ? 'text-red-900' : 'text-gray-700'}`}>Reschedule</h3>
                              <p className="text-sm text-gray-500">Ganti hari atau jam perkuliahan</p>
                           </div>
                        </div>
                        {formData.type === 'reschedule' && <CheckCircle2 className="text-red-900" size={24} />}
                     </div>

                     <div 
                        onClick={() => setFormData({...formData, type: 'exchange'})}
                        className={`cursor-pointer p-5 rounded-xl border-2 transition-all flex items-center justify-between group
                           ${formData.type === 'exchange' ? 'border-red-900 bg-red-50' : 'border-gray-100 hover:border-red-200 hover:bg-gray-50'}
                        `}
                     >
                        <div className="flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${formData.type === 'exchange' ? 'bg-red-900 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-white'}`}>
                              <MapPin size={24} />
                           </div>
                           <div>
                              <h3 className={`font-bold text-lg ${formData.type === 'exchange' ? 'text-red-900' : 'text-gray-700'}`}>Pindah Ruangan</h3>
                              <p className="text-sm text-gray-500">Hanya ganti ruangan, waktu tetap</p>
                           </div>
                        </div>
                        {formData.type === 'exchange' && <CheckCircle2 className="text-red-900" size={24} />}
                     </div>
                  </div>
               </div>

               <hr className="border-gray-100" />

               {/* Step 2: Detail Waktu Baru */}
               <div>
                  <label className="text-sm font-bold text-gray-900 mb-4 block uppercase tracking-wide">2. Detail Jadwal Pengganti</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500">TANGGAL BARU</label>
                        <input 
                           type="date" 
                           className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900 focus:bg-white transition-all font-medium"
                           required
                           onChange={(e) => setFormData({...formData, newDate: e.target.value})}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500">JAM MULAI</label>
                        <input 
                           type="time" 
                           className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900 focus:bg-white transition-all font-medium"
                           required
                           onChange={(e) => setFormData({...formData, newTimeStart: e.target.value})}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500">JAM SELESAI</label>
                        <input 
                           type="time" 
                           className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900 focus:bg-white transition-all font-medium"
                           required
                           onChange={(e) => setFormData({...formData, newTimeEnd: e.target.value})}
                        />
                     </div>
                  </div>
               </div>

               {/* Step 3: Alasan */}
               <div>
                  <label className="text-sm font-bold text-gray-900 mb-4 block uppercase tracking-wide">3. Alasan Pengajuan</label>
                  <textarea 
                     rows={4}
                     className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900 focus:bg-white transition-all resize-none text-base"
                     placeholder="Jelaskan alasan Anda secara rinci (Contoh: Sakit, Bentrok jadwal lomba, dll)..."
                     required
                     onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  ></textarea>
               </div>

               {/* Footer Action */}
               <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-100">
                  <button 
                     type="button"
                     onClick={() => router.push(`/Jadwal/${params.slug}`)} 
                     className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                     Batalkan
                  </button>
                  <button 
                     type="submit" 
                     className="px-8 py-3 bg-red-900 text-white rounded-xl font-bold hover:bg-red-800 transition-all shadow-lg shadow-red-900/20 flex items-center gap-2"
                  >
                     <Save size={20} />
                     Kirim Pengajuan
                     <ArrowRight size={20} />
                  </button>
               </div>

            </form>
         </div>
      </div>
    </div>
  );
}