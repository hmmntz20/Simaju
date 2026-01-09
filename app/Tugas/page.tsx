"use client";

import React, { useState } from 'react';
import { coursesData } from '@/app/lib/data';
import Link from 'next/link';
import { BookOpen, Calendar, CheckCircle2, Clock, AlertCircle, ArrowRight, XCircle } from 'lucide-react';

export default function TugasPage() {
  const [activeFilter, setActiveFilter] = useState<'BELUM_SELESAI' | 'SELESAI'>('BELUM_SELESAI');

  // 1. Data Flattening & Date Simulation
  const allTasks = coursesData.flatMap((course) => 
    (course.tasks || []).map((task) => ({
      ...task,
      courseName: course.name,
      courseSlug: course.slug,
      courseCode: course.code,
    }))
  );

  // Simulasi hari ini: 20 Januari 2026 (Agar sesuai dengan data dummy 2026)
  const today = new Date("2026-01-20");

  // Helper Check Late
  const isLate = (deadlineString: string) => new Date(deadlineString) < today;

  // 2. Hitung Statistik untuk Widget (INFO CARD)
  const stats = {
    pending: allTasks.filter(t => !t.isCompleted && !isLate(t.deadline)).length,
    late: allTasks.filter(t => !t.isCompleted && isLate(t.deadline)).length,
    completed: allTasks.filter(t => t.isCompleted).length
  };

  // 3. Filter List Utama
  const filteredTasks = allTasks.filter((task) => {
    if (activeFilter === 'SELESAI') {
      return task.isCompleted === true;
    } else {
      // 'BELUM_SELESAI' menampilkan Pending DAN Terlambat
      return task.isCompleted === false;
    }
  });

  // 4. Sorting: Urutkan berdasarkan Deadline Terdekat/Terlampau
  filteredTasks.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="p-8 w-full space-y-8 animate-in fade-in duration-500">
      
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 pb-6 gap-4">
        <div>
           <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Daftar Tugas</h1>
           <p className="text-lg text-gray-500">Pantau progres akademik dan tenggat waktu tugasmu.</p>
        </div>
      </div>

      {/* --- WIDGET STATISTIK (INFO CARDS) --- */}
      {/* Ini adalah tambahan card baru untuk informasi status tugas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Tugas Pending (Mendatang) */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Clock size={24} />
              </div>
              <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Segera Dikerjakan</p>
                  <h3 className="text-2xl font-black text-gray-900">{stats.pending} <span className="text-sm font-medium text-gray-500">Tugas</span></h3>
              </div>
          </div>

          {/* Card 2: Tugas Terlewat (Overdue) - REQUEST BARU */}
          <div className="bg-white p-5 rounded-2xl border border-red-100 shadow-sm flex items-center gap-4 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-16 h-16 bg-red-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center z-10">
                  <AlertCircle size={24} />
              </div>
              <div className="z-10">
                  <p className="text-xs font-bold text-red-400 uppercase tracking-wider">Melewati Deadline</p>
                  <h3 className="text-2xl font-black text-red-900">{stats.late} <span className="text-sm font-medium text-red-700">Tugas</span></h3>
              </div>
          </div>

          {/* Card 3: Tugas Selesai */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                  <CheckCircle2 size={24} />
              </div>
              <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tugas Selesai</p>
                  <h3 className="text-2xl font-black text-gray-900">{stats.completed} <span className="text-sm font-medium text-gray-500">Tugas</span></h3>
              </div>
          </div>
      </div>

      {/* --- FILTER TABS --- */}
      <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
           <button 
             onClick={() => setActiveFilter('BELUM_SELESAI')}
             className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeFilter === 'BELUM_SELESAI' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
           >
             Belum Selesai
             <span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-0.5 rounded-full">{stats.pending + stats.late}</span>
           </button>
           <button 
             onClick={() => setActiveFilter('SELESAI')}
             className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeFilter === 'SELESAI' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
           >
             Selesai
             <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full">{stats.completed}</span>
           </button>
      </div>

      {/* --- LIST TUGAS --- */}
      <div className="space-y-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const late = isLate(task.deadline);

            return (
              <div 
                key={task.id} 
                className={`group bg-white border rounded-2xl p-6 transition-all hover:shadow-md flex flex-col md:flex-row gap-6 items-start md:items-center justify-between
                  ${late && !task.isCompleted ? 'border-red-200 bg-red-50/20' : 'border-gray-200'}
                `}
              >
                
                {/* KIRI: Info Utama */}
                <div className="flex gap-4 items-start">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 
                      ${task.isCompleted ? 'bg-green-100 text-green-600' : (late ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600')}
                  `}>
                    {task.isCompleted ? <CheckCircle2 size={24}/> : (late ? <XCircle size={24}/> : <BookOpen size={24}/>)}
                  </div>
                  
                  <div>
                    {/* Status Badge */}
                    <div className="flex items-center gap-2 mb-1">
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{task.courseName}</span>
                       {late && !task.isCompleted && (
                         <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 border border-red-200 uppercase flex items-center gap-1">
                           <AlertCircle size={10} /> Terlambat
                         </span>
                       )}
                    </div>
                    
                    <h3 className={`text-lg font-bold mb-1 ${task.isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>

                    {/* Deadline Info */}
                    <div className="flex items-center gap-2 text-sm">
                       <Calendar size={16} className={late && !task.isCompleted ? 'text-red-600' : 'text-gray-400'} />
                       <span className={`font-medium ${late && !task.isCompleted ? 'text-red-700' : 'text-gray-600'}`}>
                         Deadline: {formatDate(task.deadline)}
                       </span>
                    </div>
                  </div>
                </div>

                {/* KANAN: Action Button */}
                <Link href={`/Jadwal/${task.courseSlug}`} className="w-full md:w-auto">
                   <button className="w-full md:w-auto px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-900 hover:text-white hover:border-black transition-all flex items-center justify-center gap-2">
                      Lihat Detail <ArrowRight size={16} />
                   </button>
                </Link>

              </div>
            );
          })
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                <CheckCircle2 size={32} className="text-gray-300" />
             </div>
             <h3 className="text-lg font-bold text-gray-900">Tidak ada tugas</h3>
             <p className="text-gray-500">Anda tidak memiliki tugas di kategori ini.</p>
          </div>
        )}
      </div>

    </div>
  );
}