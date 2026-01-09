"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, Lock, Eye, EyeOff, AlertCircle, ArrowRight, 
  ShieldCheck, GraduationCap, X, ExternalLink, Info 
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // State untuk Modal Forgot Password
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (formData.password.length < 6) {
        setError('Password minimal 6 karakter.');
        setIsLoading(false);
        return;
      }

      const input = formData.identifier.toLowerCase();
      if (input.includes('admin') || input.includes('operator')) {
        router.push('/Operator/TambahJadwal');
      } else if (input.includes('dosen') || input.length === 10) {
        router.push('/Dosen/Pengajuan');
      } else {
        router.push('/');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans relative">
      
      {/* 1. BAGIAN KIRI: BRANDING (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-red-900 relative flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-red-800 blur-3xl"></div>
            <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-red-950 blur-3xl"></div>
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.1 }}></div>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-red-900 shadow-lg">
             <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide">SIMAJU</h1>
            <p className="text-[10px] text-red-200 tracking-widest uppercase">Telkom University</p>
          </div>
        </div>

        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Kelola Jadwal Kuliah <br/> Lebih <span className="text-red-300">Efisien.</span>
          </h2>
          <p className="text-red-100 max-w-md text-sm leading-relaxed">
            Sistem Informasi Manajemen Jadwal Terpadu. Membantu Dosen, Mahasiswa, dan Operator Akademik dalam mengatur kegiatan perkuliahan dengan mudah dan transparan.
          </p>
        </div>

        <div className="relative z-10 text-xs text-red-300">
          &copy; 2026 Telkom University. All rights reserved.
        </div>
      </div>

      {/* 2. BAGIAN KANAN: FORM LOGIN */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
          
          <div className="mb-8 text-center lg:text-left">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Selamat Datang! 👋</h3>
            <p className="text-gray-500 text-sm">Silakan masuk menggunakan akun SSO Anda.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm flex items-center gap-2 animate-in slide-in-from-top-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 ml-1">NIM / NIP / Email</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-900 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="Masukkan NIM atau Email SSO"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all font-medium text-gray-800 placeholder:text-gray-400"
                  value={formData.identifier}
                  onChange={(e) => setFormData({...formData, identifier: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                 <label className="text-xs font-bold text-gray-700">Password</label>
                 {/* Trigger Modal Forgot Password */}
                 <button 
                   type="button"
                   onClick={() => setIsForgotModalOpen(true)}
                   className="text-xs font-bold text-red-900 hover:underline hover:text-red-700 transition-colors"
                 >
                   Lupa Password?
                 </button>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-900 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Masukkan Password Anda"
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all font-medium text-gray-800 placeholder:text-gray-400"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-red-900 hover:bg-red-800 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>Masuk Aplikasi</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Demo Accounts Buttons (Opsional) */}
          <div className="mt-8 pt-6 border-t border-gray-100">
             <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mb-3">
               <ShieldCheck size={14} />
               <span>Demo Accounts (Klik untuk copy)</span>
             </div>
             <div className="flex gap-2 justify-center flex-wrap">
                <button onClick={() => setFormData({identifier: '130122001', password: 'mahasiswa123'})} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-[10px] font-bold text-gray-600 transition-colors">Mahasiswa</button>
                <button onClick={() => setFormData({identifier: '1980010120', password: 'dosen123'})} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-[10px] font-bold text-gray-600 transition-colors">Dosen</button>
                <button onClick={() => setFormData({identifier: 'operator', password: 'admin123'})} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-[10px] font-bold text-gray-600 transition-colors">Operator</button>
             </div>
          </div>
        </div>
      </div>

      {/* --- MODAL FORGOT PASSWORD --- */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100">
              
              {/* Tombol Close */}
              <button 
                onClick={() => setIsForgotModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 hover:bg-gray-100 p-1 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col items-center text-center space-y-4">
                 {/* Icon */}
                 <div className="w-14 h-14 bg-red-50 text-red-900 rounded-full flex items-center justify-center mb-2">
                    <Info size={28} />
                 </div>

                 {/* Text Content */}
                 <div>
                    <h3 className="text-xl font-black text-gray-900">Reset Password</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                       Jika Anda ingin mereset password akun SSO, silahkan hubungi <span className="font-bold text-gray-800">Operator Bagian Akademik</span> atau akses layanan mandiri melalui tautan berikut:
                    </p>
                 </div>

                 {/* Link Button */}
                 <a 
                   href="https://satu.telkomuniversity.ac.id/auth/forgot-password" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-full py-3 bg-red-50 text-red-900 font-bold rounded-xl border border-red-100 hover:bg-red-100 hover:border-red-200 transition-all flex items-center justify-center gap-2 group"
                 >
                    <span>Buka Tel-U Satu</span>
                    <ExternalLink size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"/>
                 </a>

                 <div className="text-[10px] text-gray-400 bg-gray-50 px-3 py-2 rounded-lg w-full">
                    Note: Pastikan Anda menggunakan email institusi yang terdaftar.
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
}