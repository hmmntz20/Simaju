"use client";

import React, { useState } from 'react';
import { 
  Trash2, Search, Filter, AlertTriangle, X, CheckCircle2, 
  Calendar, Clock, MapPin, User, BookOpen, MoreVertical 
} from 'lucide-react';

// --- Dummy Data Jadwal ---
const initialSchedules = [
  { id: 1, kode: 'CSG2H3', matkul: 'Struktur Data', dosen: 'Dr. Budi Santoso', kelas: 'IF-45-01', hari: 'Senin', jam: '08:00 - 10:00', ruangan: 'TULT 0101', sks: 3 },
  { id: 2, kode: 'CSH2D3', matkul: 'Teori Peluang', dosen: 'Siti Aminah, M.T.', kelas: 'IF-45-02', hari: 'Senin', jam: '10:00 - 12:00', ruangan: 'GKU 0304', sks: 3 },
  { id: 3, kode: 'CSG2H3', matkul: 'Struktur Data', dosen: 'Dr. Budi Santoso', kelas: 'IF-45-03', hari: 'Selasa', jam: '13:00 - 15:00', ruangan: 'TULT 0501', sks: 3 },
  { id: 4, kode: 'CSI2J3', matkul: 'Algoritma Pemrograman', dosen: 'Prof. Rhenald', kelas: 'IF-45-01', hari: 'Rabu', jam: '08:00 - 10:00', ruangan: 'GKU 0301', sks: 4 },
  { id: 5, kode: 'CSK2L2', matkul: 'Sistem Operasi', dosen: 'Dedi Gunawan, M.Kom', kelas: 'IF-45-04', hari: 'Kamis', jam: '09:00 - 11:00', ruangan: 'TULT 0101', sks: 3 },
];

export default function HapusJadwalPage() {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchedule, setSelectedSchedule] = useState<any>(null); // Untuk Modal Konfirmasi
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Filter Logic
  const filteredSchedules = schedules.filter(item => 
    item.matkul.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.kode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.dosen.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.kelas.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Trigger Modal Hapus
  const confirmDelete = (schedule: any) => {
    setSelectedSchedule(schedule);
    setShowModal(true);
  };

  // Eksekusi Hapus
  const handleDelete = () => {
    if (selectedSchedule) {
      setSchedules(prev => prev.filter(item => item.id !== selectedSchedule.id));
      setShowModal(false);
      setNotification(`Jadwal ${selectedSchedule.matkul} berhasil dihapus.`);
      
      // Auto hide notif
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <div className="p-8 w-full min-h-screen bg-gray-50/50 pb-20 animate-in fade-in duration-500 relative">
      
      {/* 1. NOTIFICATION TOAST */}
      {notification && (
        <div className="fixed top-24 right-8 z-50 bg-green-900 text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 animate-in slide-in-from-right duration-300">
           <div className="bg-white/20 p-1 rounded-full"><CheckCircle2 size={20} /></div>
           <div>
             <h4 className="font-bold text-sm">Berhasil</h4>
             <p className="text-xs text-green-100">{notification}</p>
           </div>
           <button onClick={() => setNotification(null)} className="ml-2 hover:bg-white/20 p-1 rounded"><X size={16}/></button>
        </div>
      )}

      {/* 2. HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Hapus Jadwal Kuliah</h1>
          <p className="text-gray-500 mt-1">Cari dan hapus jadwal yang sudah tidak berlaku atau salah input.</p>
        </div>
      </div>

      {/* 3. SEARCH & FILTER BAR */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:w-96 group">
            <input 
              type="text" 
              placeholder="Cari Mata Kuliah, Kode, Dosen, atau Kelas..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all text-sm group-hover:bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-900" size={18} />
         </div>

         <div className="flex gap-2 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">
               <Filter size={16} /> Filter
            </button>
         </div>
      </div>

      {/* 4. DATA TABLE LIST */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
           <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Mata Kuliah</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dosen & Kelas</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Waktu & Tempat</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
              {filteredSchedules.length > 0 ? (
                 filteredSchedules.map((item) => (
                    <tr key={item.id} className="group hover:bg-red-50/30 transition-colors">
                       <td className="px-6 py-4">
                          <div className="flex items-start gap-3">
                             <div className="w-10 h-10 rounded-lg bg-red-50 text-red-900 flex items-center justify-center font-bold text-xs shadow-sm">
                                {item.kode.substring(0, 3)}
                             </div>
                             <div>
                                <p className="font-bold text-gray-900 text-sm">{item.matkul}</p>
                                <p className="text-xs text-gray-500 font-mono mt-0.5">{item.kode} • {item.sks} SKS</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          <div className="space-y-1">
                             <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                <User size={14} className="text-gray-400" /> {item.dosen}
                             </div>
                             <div className="flex items-center gap-2 text-xs text-gray-500">
                                <BookOpen size={14} className="text-gray-400" /> Kelas {item.kelas}
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          <div className="space-y-1">
                             <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                <Calendar size={14} className="text-gray-400" /> {item.hari}, {item.jam}
                             </div>
                             <div className="flex items-center gap-2 text-xs text-gray-500">
                                <MapPin size={14} className="text-gray-400" /> {item.ruangan}
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-right">
                          <button 
                             onClick={() => confirmDelete(item)}
                             className="p-2 bg-white border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 rounded-lg transition-all shadow-sm group-hover:scale-105"
                             title="Hapus Jadwal Ini"
                          >
                             <Trash2 size={18} />
                          </button>
                       </td>
                    </tr>
                 ))
              ) : (
                 <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                       <div className="flex flex-col items-center justify-center gap-3">
                          <Search size={40} className="text-gray-200" />
                          <p>Data jadwal tidak ditemukan.</p>
                       </div>
                    </td>
                 </tr>
              )}
           </tbody>
        </table>
      </div>

      {/* 5. MODAL KONFIRMASI (Overlay) */}
      {showModal && selectedSchedule && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in-95 duration-200">
               
               <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <AlertTriangle size={24} />
               </div>
               
               <h3 className="text-xl font-bold text-center text-gray-900 mb-2">Hapus Jadwal Ini?</h3>
               <p className="text-center text-gray-500 text-sm mb-6">
                  Anda akan menghapus jadwal mata kuliah <span className="font-bold text-gray-800">{selectedSchedule.matkul}</span> kelas <span className="font-bold text-gray-800">{selectedSchedule.kelas}</span>. Tindakan ini tidak dapat dibatalkan.
               </p>
               
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 text-sm">
                  <div className="flex justify-between py-1 border-b border-gray-200 border-dashed">
                     <span className="text-gray-500">Kode Matkul</span>
                     <span className="font-mono font-medium">{selectedSchedule.kode}</span>
                  </div>
                  <div className="flex justify-between py-1 mt-1">
                     <span className="text-gray-500">Jadwal</span>
                     <span className="font-medium text-red-900">{selectedSchedule.hari}, {selectedSchedule.jam}</span>
                  </div>
               </div>

               <div className="flex gap-3">
                  <button 
                     onClick={() => setShowModal(false)}
                     className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors"
                  >
                     Batal
                  </button>
                  <button 
                     onClick={handleDelete}
                     className="flex-1 px-4 py-2.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
                  >
                     Ya, Hapus
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}