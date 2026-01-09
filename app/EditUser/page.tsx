"use client";

import React, { useState } from 'react';
import { 
  User, Search, Filter, Edit3, Lock, CheckCircle2, XCircle, 
  Shield, Mail, Smartphone, Save, X, AlertCircle, Trash2
} from 'lucide-react';

// --- Dummy Data User ---
const initialUsers = [
  { id: 1, name: "Muhammad Farhan", email: "farhan@student.telkom.ac.id", role: "MAHASISWA", identifier: "130122001", status: "ACTIVE", phone: "08123456789" },
  { id: 2, name: "Dr. Budi Santoso", email: "budi.santoso@telkom.ac.id", role: "DOSEN", identifier: "1980010120", status: "ACTIVE", phone: "08198765432" },
  { id: 3, name: "Siti Aminah, M.T.", email: "siti.aminah@telkom.ac.id", role: "DOSEN", identifier: "1990020230", status: "SUSPENDED", phone: "081299887766" },
  { id: 4, name: "Admin Prodi", email: "admin.prodi@telkom.ac.id", role: "OPERATOR", identifier: "OP001", status: "ACTIVE", phone: "-" },
  { id: 5, name: "Sarah Amalia", email: "sarah@student.telkom.ac.id", role: "MAHASISWA", identifier: "130122045", status: "ACTIVE", phone: "08567890123" },
];

export default function EditUserPage() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL"); // ALL, MAHASISWA, DOSEN, OPERATOR
  
  // State Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // <--- State Baru untuk Modal Hapus
  const [selectedUser, setSelectedUser] = useState<any>(null);
  
  // State Form Edit
  const [editForm, setEditForm] = useState<any>({});

  // State Notifikasi
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // --- LOGIC ---

  const filteredUsers = users.filter(user => {
    const matchSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        user.identifier.includes(searchTerm) || 
                        user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter === "ALL" || user.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleEditClick = (user: any) => {
    setSelectedUser(user);
    setEditForm({ ...user }); // Copy data ke form sementara
    setIsEditModalOpen(true);
  };

  const handleResetPasswordClick = (user: any) => {
    setSelectedUser(user);
    setIsResetModalOpen(true);
  };

  // 1. Fungsi Klik Tombol Hapus (Buka Modal)
  const handleDeleteClick = (user: any) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers(users.map(u => u.id === selectedUser.id ? editForm : u));
    setIsEditModalOpen(false);
    showNotification("Data pengguna berhasil diperbarui.", "success");
  };

  const handleConfirmReset = () => {
    // Logic reset password ke default (misal: Telkom2026)
    setIsResetModalOpen(false);
    showNotification(`Password ${selectedUser.name} direset ke default.`, "success");
  };

  // 2. Fungsi Konfirmasi Hapus (Eksekusi Hapus)
  const handleConfirmDelete = () => {
    setUsers(users.filter(u => u.id !== selectedUser.id)); // Hapus dari state
    setIsDeleteModalOpen(false);
    showNotification(`Pengguna ${selectedUser.name} berhasil dihapus.`, "success");
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="p-8 w-full min-h-screen bg-gray-50/50 pb-20 animate-in fade-in duration-500 relative">

      {/* 1. NOTIFICATION TOAST */}
      {notification && (
        <div className={`fixed top-24 right-8 z-[70] px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 animate-in slide-in-from-right duration-300
           ${notification.type === 'success' ? 'bg-green-900 text-white' : 'bg-red-900 text-white'}
        `}>
           <div className="bg-white/20 p-1 rounded-full">
             {notification.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
           </div>
           <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      {/* 2. HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Kelola Pengguna</h1>
          <p className="text-gray-500 mt-1">Edit data profil, reset password, dan atur status aktif pengguna.</p>
        </div>
        <button className="px-5 py-2.5 bg-red-900 text-white rounded-xl font-bold hover:bg-red-800 transition-colors shadow-lg shadow-red-200">
            + User Baru
        </button>
      </div>

      {/* 3. FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {['ALL', 'MAHASISWA', 'DOSEN', 'OPERATOR'].map((role) => (
                <button 
                  key={role}
                  onClick={() => setRoleFilter(role)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap
                    ${roleFilter === role ? 'bg-red-50 text-red-900 border border-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}
                  `}
                >
                  {role === 'ALL' ? 'Semua Role' : role}
                </button>
            ))}
         </div>

         <div className="relative w-full md:w-80 group">
            <input 
              type="text" 
              placeholder="Cari Nama, NIM/NIP, atau Email..." 
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-900/20 focus:border-red-900 transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
         </div>
      </div>

      {/* 4. USER LIST TABLE */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
           <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">User Profile</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Role & ID</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                 <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
              {filteredUsers.length > 0 ? (
                 filteredUsers.map((user) => (
                    <tr key={user.id} className="group hover:bg-gray-50 transition-colors">
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-xs">
                                {user.name.substring(0,2).toUpperCase()}
                             </div>
                             <div>
                                <p className="font-bold text-gray-900 text-sm">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold mb-1
                             ${user.role === 'MAHASISWA' ? 'bg-blue-50 text-blue-700' : 
                               user.role === 'DOSEN' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}
                          `}>
                             {user.role}
                          </span>
                          <p className="text-xs font-mono text-gray-500">{user.identifier}</p>
                       </td>
                       <td className="px-6 py-4">
                          {user.status === 'ACTIVE' ? (
                             <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded-lg w-fit">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Aktif
                             </span>
                          ) : (
                             <span className="flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 px-2 py-1 rounded-lg w-fit">
                                <XCircle size={12} /> Suspended
                             </span>
                          )}
                       </td>
                       <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                             <button 
                               onClick={() => handleResetPasswordClick(user)}
                               className="p-2 bg-white border border-gray-200 text-gray-400 hover:text-yellow-600 hover:border-yellow-200 hover:bg-yellow-50 rounded-lg transition-all shadow-sm group-hover:scale-105"
                               title="Reset Password"
                             >
                                <Lock size={16} />
                             </button>
                             <button 
                               onClick={() => handleEditClick(user)}
                               className="p-2 bg-white border border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 rounded-lg transition-all shadow-sm group-hover:scale-105"
                               title="Edit Data"
                             >
                                <Edit3 size={16} />
                             </button>
                             <button 
                                onClick={() => handleDeleteClick(user)} // <--- Panggil Fungsi Delete
                                className="p-2 bg-white border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 rounded-lg transition-all shadow-sm group-hover:scale-105"
                                title="Hapus User Ini"
                             >
                                <Trash2 size={16} />
                             </button>
                          </div>
                       </td>
                    </tr>
                 ))
              ) : (
                 <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400">User tidak ditemukan.</td>
                 </tr>
              )}
           </tbody>
        </table>
      </div>

      {/* 5. MODAL EDIT USER */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
           <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-gray-900">Edit Data Pengguna</h3>
                 <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-900"><X size={20}/></button>
              </div>
              
              <form onSubmit={handleSaveChanges} className="p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-gray-500">Nama Lengkap</label>
                       <div className="relative">
                          <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                          <input 
                            type="text" 
                            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-red-900 focus:outline-none"
                            value={editForm.name}
                            onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          />
                       </div>
                    </div>
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-gray-500">NIM / NIP</label>
                       <div className="relative">
                          <Shield size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                          <input 
                            type="text" 
                            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-500"
                            value={editForm.identifier}
                            disabled
                          />
                       </div>
                    </div>
                 </div>

                 <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Email Kampus</label>
                    <div className="relative">
                       <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                       <input 
                         type="email" 
                         className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-red-900 focus:outline-none"
                         value={editForm.email}
                         onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500">No. Telepon</label>
                        <div className="relative">
                           <Smartphone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                           <input 
                             type="text" 
                             className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-red-900 focus:outline-none"
                             value={editForm.phone}
                             onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                           />
                        </div>
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500">Status Akun</label>
                        <select 
                          className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-red-900 focus:outline-none"
                          value={editForm.status}
                          onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                        >
                           <option value="ACTIVE">Active (Aktif)</option>
                           <option value="SUSPENDED">Suspended (Non-Aktif)</option>
                        </select>
                     </div>
                 </div>

                 <div className="pt-4 flex gap-3">
                    <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50">Batal</button>
                    <button type="submit" className="flex-1 py-2.5 bg-red-900 rounded-xl text-sm font-bold text-white hover:bg-red-800 flex items-center justify-center gap-2">
                       <Save size={16} /> Simpan Perubahan
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* 6. MODAL RESET PASSWORD */}
      {isResetModalOpen && selectedUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
           <div className="bg-white rounded-2xl w-full max-w-sm p-6 text-center animate-in zoom-in-95">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Lock size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Reset Password?</h3>
              <p className="text-sm text-gray-500 mt-2 mb-6">
                 Apakah Anda yakin ingin mereset password untuk <span className="font-bold text-gray-800">{selectedUser.name}</span>? Password akan kembali ke default.
              </p>
              <div className="flex gap-3">
                 <button onClick={() => setIsResetModalOpen(false)} className="flex-1 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50">Batal</button>
                 <button onClick={handleConfirmReset} className="flex-1 py-2 bg-orange-600 rounded-xl text-sm font-bold text-white hover:bg-orange-700">Ya, Reset</button>
              </div>
           </div>
        </div>
      )}

      {/* 7. MODAL DELETE CONFIRMATION (Baru) */}
      {isDeleteModalOpen && selectedUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
           <div className="bg-white rounded-2xl w-full max-w-sm p-6 text-center animate-in zoom-in-95 shadow-2xl border border-gray-100">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Trash2 size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Hapus Pengguna?</h3>
              <p className="text-sm text-gray-500 mt-2 mb-6">
                 Anda akan menghapus data <span className="font-bold text-gray-800">{selectedUser.name}</span>. Tindakan ini <span className="text-red-600 font-bold">tidak dapat dibatalkan</span>.
              </p>
              <div className="flex gap-3">
                 <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
                    Batal
                 </button>
                 <button onClick={handleConfirmDelete} className="flex-1 py-2 bg-red-600 rounded-xl text-sm font-bold text-white hover:bg-red-700 shadow-lg shadow-red-200 transition-colors">
                    Ya, Hapus
                 </button>
              </div>
           </div>
        </div>
      )}

    </div>
  );
}