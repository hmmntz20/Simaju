"use client";

import React from 'react';
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  AlertCircle, 
  Calendar, 
  MoreHorizontal 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      
      {/* --- SECTION 1: WELCOME BANNER --- */}
      <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Selamat Pagi, Mahasiswa! 👋</h1>
          <p className="opacity-90 font-light">
            Kamu memiliki <span className="font-bold underline">2 mata kuliah</span> dan <span className="font-bold underline">1 tugas deadline</span> hari ini. Tetap semangat!
          </p>
        </div>
        {/* Decorative Circle Background */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* --- SECTION 2: QUICK STATS (Widgets) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="IPS SEMENTARA" 
          value="3.85" 
          icon={<TrendingUp size={20} className="text-green-600"/>} 
          trend="+0.12 dari semester lalu"
        />
        <StatCard 
          label="SKS DIAMBIL" 
          value="21" 
          icon={<BookOpen size={20} className="text-blue-600"/>} 
          trend="Beban Normal"
        />
        <StatCard 
          label="KEHADIRAN" 
          value="95%" 
          icon={<CheckCircle size={20} className="text-teal-600"/>} 
          trend="Aman (>75%)"
        />
        <StatCard 
          label="TUGAS PENDING" 
          value="3" 
          icon={<AlertCircle size={20} className="text-orange-600"/>} 
          trend="1 Deadline Hari Ini"
          isAlert={true}
        />
      </div>

      {/* --- SECTION 3: MAIN CONTENT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* KOLOM KIRI (2/3 Lebar): Jadwal & Tugas */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Widget: Jadwal Hari Ini */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Clock size={18} className="text-red-900"/> JADWAL HARI INI
              </h3>
              <button className="text-xs font-bold text-red-900 hover:underline">LIHAT SEMUA</button>
            </div>
            <div className="p-4 space-y-4">
              <ScheduleItem 
                time="08:00 - 10:00" 
                matkul="TEORI PELUANG" 
                room="TULT 0713" 
                status="Sedang Berlangsung" 
                isLive={true}
              />
              <ScheduleItem 
                time="10:30 - 12:30" 
                matkul="STRUKTUR DATA" 
                room="GKU 0304" 
                status="Akan Datang"
              />
            </div>
          </div>

          {/* Widget: Tugas Progress */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <BookOpen size={18} className="text-red-900"/> TUGAS & DEADLINE
              </h3>
              <button className="text-xs font-bold text-red-900 hover:underline">LIHAT SEMUA</button>
            </div>
            <div className="p-6 space-y-5">
              <TaskItem 
                title="Laporan Praktikum Modul 3" 
                matkul="Praktikum STD" 
                deadline="Hari ini, 23:59" 
                progress={80} 
                urgent={true}
              />
              <TaskItem 
                title="Makalah Studi Kasus" 
                matkul="Teori Peluang" 
                deadline="Besok, 10:00" 
                progress={30} 
              />
              <TaskItem 
                title="Project Proposal" 
                matkul="RPL" 
                deadline="29 Des 2025" 
                progress={0} 
              />
            </div>
          </div>

        </div>

        {/* KOLOM KANAN (1/3 Lebar): Event & Info */}
        <div className="space-y-6">
          
          {/* Widget: Kalender Mini / Event */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">EVENT KAMPUS</h3>
              <MoreHorizontal size={16} className="text-gray-400 cursor-pointer"/>
            </div>
            
            <div className="space-y-4">
              <EventItem 
                date="28" month="DES" 
                title="Seminar Cyber Security" 
                loc="Auditorium Gd. K"
              />
              <EventItem 
                date="05" month="JAN" 
                title="Open Recruitment UKM" 
                loc="Student Center"
              />
              <EventItem 
                date="10" month="JAN" 
                title="Pekan Olahraga Telkom" 
                loc="Telkom University Convention Hall"
              />
            </div>

            <button className="w-full mt-4 py-2 text-sm border border-dashed border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-red-900 hover:border-red-900 transition-all font-medium">
              + Tambah Event Pribadi
            </button>
          </div>

          {/* Widget: Pengumuman Akademik */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-yellow-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-yellow-800 text-sm mb-1">PENGUMUMAN PENTING</h4>
                <p className="text-xs text-yellow-800/80 leading-relaxed">
                  Batas akhir input KRS untuk semester depan adalah tanggal <strong>30 Januari 2026</strong>. Pastikan sudah melakukan perwalian dengan dosen wali.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* --- SUB-COMPONENTS (Fixed with TypeScript Interfaces) --- */

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  isAlert?: boolean; // Tanda tanya (?) berarti optional
}

function StatCard({ label, value, icon, trend, isAlert }: StatCardProps) {
  return (
    <div className={`bg-white p-5 rounded-xl border shadow-sm transition-all hover:-translate-y-1 ${isAlert ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
        <div className={`p-2 rounded-lg ${isAlert ? 'bg-white' : 'bg-gray-50'}`}>{icon}</div>
      </div>
      <div className="text-2xl font-extrabold text-gray-800 mb-1">{value}</div>
      <p className={`text-xs ${isAlert ? 'text-red-600 font-bold' : 'text-gray-500'}`}>{trend}</p>
    </div>
  );
}

interface ScheduleItemProps {
  time: string;
  matkul: string;
  room: string;
  status: string;
  isLive?: boolean; // Optional
}

function ScheduleItem({ time, matkul, room, status, isLive }: ScheduleItemProps) {
  return (
    <div className={`flex items-center gap-4 p-3 rounded-lg border ${isLive ? 'bg-red-50 border-red-200' : 'bg-white border-transparent hover:bg-gray-50'}`}>
      <div className="text-center min-w-[60px]">
        <span className={`text-xs font-bold block ${isLive ? 'text-red-900' : 'text-gray-500'}`}>{time.split('-')[0]}</span>
        <span className="text-[10px] text-gray-400">{time.split('-')[1]}</span>
      </div>
      <div className="w-[2px] h-8 bg-gray-200"></div>
      <div className="flex-1">
        <h4 className="font-bold text-gray-800 text-sm">{matkul}</h4>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>{room}</span>
          {isLive && <span className="px-2 py-0.5 bg-red-900 text-white rounded text-[9px] font-bold animate-pulse">LIVE</span>}
        </div>
      </div>
    </div>
  );
}

interface TaskItemProps {
  title: string;
  matkul: string;
  deadline: string;
  progress: number;
  urgent?: boolean; // Optional
}

function TaskItem({ title, matkul, deadline, progress, urgent }: TaskItemProps) {
  return (
    <div>
      <div className="flex justify-between items-end mb-1">
        <div>
          <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
          <span className="text-xs text-gray-500">{matkul}</span>
        </div>
        <span className={`text-xs font-bold ${urgent ? 'text-red-600' : 'text-gray-400'}`}>{deadline}</span>
      </div>
      {/* Progress Bar Custom */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${urgent ? 'bg-red-600' : 'bg-gray-800'}`} 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

interface EventItemProps {
  date: string;
  month: string;
  title: string;
  loc: string;
}

function EventItem({ date, month, title, loc }: EventItemProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-gray-100 border border-gray-300 rounded-lg p-2 text-center min-w-[50px]">
        <span className="block text-xl font-bold text-gray-800 leading-none">{date}</span>
        <span className="text-[10px] font-bold text-gray-500 uppercase">{month}</span>
      </div>
      <div>
        <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{title}</h4>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Calendar size={10} />
          <span>{loc}</span>
        </div>
      </div>
    </div>
  );
}