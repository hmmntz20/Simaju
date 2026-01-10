"use client";

import React, { useState, useEffect } from 'react';
import { 
  Save, X, Calendar, Clock, MapPin, User, BookOpen, 
  AlertCircle, CheckCircle2, Search, Info, HelpCircle 
} from 'lucide-react';

export default function TambahJadwalPage() {
  const [formData, setFormData] = useState({
    mataKuliah: '',
    kodeMatkul: '',
    kelas: '',
    dosen: '',
    ruangan: '',
    hari: '',
    jamMulai: '',
    jamSelesai: '',
    sks: 3
  });

  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState<'IDLE' | 'AVAILABLE' | 'CONFLICT'>('IDLE');
  
  // State untuk Modal Konfirmasi
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // Simulasi Pengecekan Bentrok
  useEffect(() => {
    const { hari, jamMulai, jamSelesai, ruangan } = formData;
    
    if (hari && jamMulai && jamSelesai && ruangan) {
      setIsChecking(true);
      setStatus('IDLE');

      const timer = setTimeout(() => {
        setIsChecking(false);
        if (ruangan === 'TULT 0101' && hari === 'Senin' && jamMulai === '08:00') {
          setStatus('CONFLICT');
        } else {
          setStatus('AVAILABLE');
        }
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setStatus('IDLE');
    }
  }, [formData.hari, formData.jamMulai, formData.jamSelesai, formData.ruangan]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 1. Handle Submit: Buka Modal Konfirmasi
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'CONFLICT') {
      alert("Tidak dapat menyimpan: Jadwal bentrok!");
      return;
    }
    // Buka popup verifikasi
    setIsConfirmOpen(true);
  };

  // 2. Handle Konfirmasi "YA"
  const handleConfirmSave = () => {
    setIsConfirmOpen(false);
    // Disini logika simpan ke database
    alert("Jadwal Berhasil Disimpan ke Database!");
    
    // Opsional: Reset form setelah simpan
    setFormData({
        mataKuliah: '', kodeMatkul: '', kelas: '', dosen: '', 
        ruangan: '', hari: '', jamMulai: '', jamSelesai: '', sks: 3
    });
    setStatus('IDLE');
  };

  return (
    <div className="p-8 w-full min-h-screen bg-gray-50/50 pb-20 animate-in fade-in duration-500 relative">
      
      {/* HEADER */}
      <div className="flex items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Tambah Jadwal Baru</h1>
          <p className="text-gray-500 mt-1">Input jadwal perkuliahan semester ganjil 2025/2026.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* KOLOM KIRI: FORM INPUT */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm h-fit">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Detail Akademik */}
            <div className="space-y-4">
               <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4">
                  1. Detail Akademik
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Nama Mata Kuliah</label>
                    <div className="relative">
                       <input 
                         name="mataKuliah"
                         type="text" 
                         placeholder="Contoh: Algoritma Pemrograman" 
                         className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all"
                         value={formData.mataKuliah}
                         onChange={handleChange}
                         required
                       />
                       <BookOpen size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Kode Matkul</label>
                    <input 
                      name="kodeMatkul"
                      type="text" 
                      placeholder="Cth: CSG2H3" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all uppercase font-mono"
                      value={formData.kodeMatkul}
                      onChange={handleChange}
                      required
                    />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Dosen Pengampu</label>
                    <div className="relative">
                       <select 
                         name="dosen"
                         className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all appearance-none"
                         value={formData.dosen}
                         onChange={handleChange}
                         required
                       >
                          <option value="">Pilih Dosen...</option>
                          <option value="Dr. Budi Santoso">Dr. Budi Santoso</option>
                          <option value="Siti Aminah, M.T.">Siti Aminah, M.T.</option>
                          <option value="Prof. Rhenald">Prof. Rhenald</option>
                       </select>
                       <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                       <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-700">Kelas</label>
                        <input 
                          name="kelas"
                          type="text" 
                          placeholder="IF-44-01" 
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all font-mono"
                          value={formData.kelas}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-gray-700">SKS</label>
                        <input 
                          name="sks"
                          type="number" 
                          min="1" max="6"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all"
                          value={formData.sks}
                          onChange={handleChange}
                        />
                      </div>
                  </div>
               </div>
            </div>

            {/* Waktu & Lokasi */}
            <div className="space-y-4 pt-4">
               <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4">
                  2. Waktu & Lokasi
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Hari</label>
                    <div className="relative">
                        <select 
                             name="hari"
                             className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all appearance-none"
                             value={formData.hari}
                             onChange={handleChange}
                             required
                           >
                              <option value="">Pilih Hari...</option>
                              <option value="Senin">Senin</option>
                              <option value="Selasa">Selasa</option>
                              <option value="Rabu">Rabu</option>
                              <option value="Kamis">Kamis</option>
                              <option value="Jumat">Jumat</option>
                              <option value="Sabtu">Sabtu</option>
                           </select>
                        <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Ruangan</label>
                    <div className="relative">
                        <select 
                             name="ruangan"
                             className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all appearance-none"
                             value={formData.ruangan}
                             onChange={handleChange}
                             required
                           >
                              <option value="">Pilih Ruangan...</option>
                              <option value="GKU 0301">GKU 0301 (Kapasitas 40)</option>
                              <option value="GKU 0304">GKU 0304 (Kapasitas 40)</option>
                              <option value="TULT 0101">TULT 0101 (Kapasitas 60)</option>
                              <option value="TULT 0501">TULT 0501 (Lab Komputer)</option>
                           </select>
                        <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</span>
                    </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Jam Mulai</label>
                    <input 
                      name="jamMulai"
                      type="time" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all"
                      value={formData.jamMulai}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Jam Selesai</label>
                    <input 
                      name="jamSelesai"
                      type="time" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all"
                      value={formData.jamSelesai}
                      onChange={handleChange}
                      required
                    />
                  </div>
               </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="pt-6 flex gap-3">
               <button 
                 type="button"
                 className="flex-1 py-3 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors"
               >
                 Reset
               </button>
               <button 
                 type="submit"
                 disabled={status === 'CONFLICT'}
                 className={`flex-[2] py-3 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2
                   ${status === 'CONFLICT' 
                      ? 'bg-gray-400 cursor-not-allowed shadow-none' 
                      : 'bg-red-900 hover:bg-red-800 hover:scale-[1.02]'}
                 `}
               >
                 <Save size={18} />
                 Simpan Jadwal
               </button>
            </div>

          </form>
        </div>

        {/* KOLOM KANAN: PREVIEW & STATUS */}
        <div className="w-full lg:w-96 space-y-6">
          <div className={`
             rounded-2xl p-6 border transition-all duration-300 relative overflow-hidden
             ${status === 'IDLE' ? 'bg-white border-gray-200' : 
               status === 'AVAILABLE' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}
          `}>
             <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20
                ${status === 'CONFLICT' ? 'bg-red-600' : status === 'AVAILABLE' ? 'bg-green-600' : 'bg-gray-400'}
             `}></div>

             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 relative z-10">Status Ketersediaan</h3>
             
             {isChecking ? (
               <div className="flex items-center gap-3 text-gray-500 animate-pulse">
                  <div className="w-5 h-5 border-2 border-gray-300 border-t-red-900 rounded-full animate-spin"></div>
                  <span className="font-medium text-sm">Mengecek ketersediaan...</span>
               </div>
             ) : (
                <div className="relative z-10">
                   {status === 'IDLE' && (
                     <div className="flex items-center gap-3 text-gray-500">
                        <Info size={24} />
                        <span className="text-sm">Lengkapi Hari, Jam, dan Ruangan untuk cek otomatis.</span>
                     </div>
                   )}
                   {status === 'AVAILABLE' && (
                     <div className="flex items-start gap-3 text-green-800">
                        <CheckCircle2 size={24} className="mt-0.5" />
                        <div>
                           <p className="font-bold text-lg">Ruangan Tersedia!</p>
                           <p className="text-xs mt-1 text-green-700">Tidak ada jadwal lain pada waktu ini.</p>
                        </div>
                     </div>
                   )}
                   {status === 'CONFLICT' && (
                     <div className="flex items-start gap-3 text-red-900">
                        <AlertCircle size={24} className="mt-0.5" />
                        <div>
                           <p className="font-bold text-lg">Terjadi Bentrok!</p>
                           <p className="text-xs mt-1 text-red-800">Ruangan {formData.ruangan} sudah dipakai oleh matkul lain pada jam tersebut.</p>
                        </div>
                     </div>
                   )}
                </div>
             )}
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Preview Kartu Jadwal</h3>
             <div className="border border-l-4 border-l-red-900 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">
                      {formData.mataKuliah || "Nama Mata Kuliah"}
                    </h3>
                    <p className="text-xs text-gray-500 font-mono mt-1">
                      {formData.kodeMatkul || "KODE"} • {formData.sks} SKS
                    </p>
                  </div>
                  <span className="bg-red-50 text-red-900 text-xs font-bold px-2 py-1 rounded-lg">
                    {formData.kelas || "KELAS"}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} className="text-red-900" />
                    <span>
                      {formData.hari || "Hari"}, {formData.jamMulai || "--:--"} - {formData.jamSelesai || "--:--"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={16} className="text-red-900" />
                    <span>{formData.ruangan || "Ruangan Belum Dipilih"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User size={16} className="text-red-900" />
                    <span className="truncate max-w-[200px]">{formData.dosen || "Nama Dosen"}</span>
                  </div>
                </div>
             </div>
             <p className="text-center text-[10px] text-gray-400 mt-4">
               *Ini adalah tampilan yang akan dilihat oleh mahasiswa.
             </p>
          </div>
        </div>
      </div>

      {/* 3. MODAL KONFIRMASI (Popup Verification) */}
      {isConfirmOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100 relative">
              
              {/* Icon */}
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                 <HelpCircle size={28} />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">Verifikasi Jadwal</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                 Apakah Anda yakin data jadwal <span className="font-bold text-gray-800">{formData.mataKuliah}</span> sudah sesuai? Data akan disimpan ke sistem.
              </p>
              
              {/* Actions */}
              <div className="flex gap-3">
                 <button 
                   onClick={() => setIsConfirmOpen(false)}
                   className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors"
                 >
                   Tidak, Cek Lagi
                 </button>
                 <button 
                   onClick={handleConfirmSave}
                   className="flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                 >
                   Ya, Simpan
                 </button>
              </div>

           </div>
        </div>
      )}

    </div>
  );
}