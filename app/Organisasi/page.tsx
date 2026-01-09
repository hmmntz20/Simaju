"use client";

import React from 'react';
import { organizationsData } from '@/app/lib/data';
import { Users, MapPin, Clock, Calendar, ChevronRight, Star, Award } from 'lucide-react';

export default function OrganisasiPage() {
  
  // Helper Format Tanggal
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', { 
      weekday: 'long', day: 'numeric', month: 'long' 
    });
  };

  return (
    <div className="p-8 w-full space-y-8 animate-in fade-in duration-500">
      
      {/* HEADER SECTION */}
      <div className="border-b border-gray-200 pb-6">
         <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Organisasi & UKM</h1>
         <p className="text-lg text-gray-500">Daftar unit kegiatan mahasiswa yang Anda ikuti.</p>
      </div>

      {/* SECTION 1: KARTU ORGANISASI */}
      <div>
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Users size={16} /> Organisasi Saya ({organizationsData.length})
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizationsData.map((org) => (
                <div key={org.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all group flex flex-col h-full">
                    
                    {/* Cover / Header Card */}
                    <div className={`h-24 ${org.logo_color} bg-opacity-20 relative`}>
                        <div className="absolute -bottom-6 left-6">
                            <div className={`w-16 h-16 rounded-xl ${org.logo_color} flex items-center justify-center border-4 border-white shadow-sm`}>
                                <Star size={28} />
                            </div>
                        </div>
                        {/* Badge Role */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm border border-gray-100 flex items-center gap-1">
                            <Award size={12} className="text-red-900"/>
                            {org.role}
                        </div>
                    </div>

                    {/* Body Card */}
                    <div className="pt-8 px-6 pb-6 flex-1 flex flex-col">
                        <div className="mb-4">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{org.category}</p>
                            <h3 className="text-xl font-black text-gray-900 leading-tight group-hover:text-red-900 transition-colors">
                                {org.name}
                            </h3>
                            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                                {org.description}
                            </p>
                        </div>

                        <div className="mt-auto space-y-3 pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Clock size={16} className="text-gray-400" />
                                <span className="font-medium">{org.schedule}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <MapPin size={16} className="text-gray-400" />
                                <span>{org.location}</span>
                            </div>
                        </div>
                    </div>

                </div>
            ))}
        </div>
      </div>

      {/* SECTION 2: AGENDA KEGIATAN BERIKUTNYA */}
      <div>
         <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Calendar size={16} /> Agenda Kegiatan Terdekat
         </h2>

         <div className="bg-white border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden">
            {organizationsData.filter(org => org.nextEvent).length > 0 ? (
                organizationsData
                    .filter(org => org.nextEvent)
                    .map((org) => (
                        <div key={`event-${org.id}`} className="p-6 flex flex-col md:flex-row md:items-center justify-between hover:bg-gray-50 transition-colors gap-4">
                            <div className="flex items-start gap-4">
                                {/* Tanggal Box */}
                                <div className="bg-red-50 text-red-900 border border-red-100 rounded-xl p-3 text-center min-w-[70px]">
                                    <span className="block text-xs font-bold uppercase">{new Date(org.nextEvent!.date).toLocaleString('id-ID', { month: 'short' })}</span>
                                    <span className="block text-2xl font-black">{new Date(org.nextEvent!.date).getDate()}</span>
                                </div>
                                
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900">{org.nextEvent!.name}</h4>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                        <span className="font-bold text-gray-700">{org.name}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><Clock size={14}/> {org.nextEvent!.time}</span>
                                    </div>
                                </div>
                            </div>

                            <button className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-800 hover:text-white transition-all flex items-center gap-2 justify-center">
                                Detail Kegiatan <ChevronRight size={16} />
                            </button>
                        </div>
                    ))
            ) : (
                <div className="p-8 text-center text-gray-500">
                    Tidak ada agenda kegiatan terdekat.
                </div>
            )}
         </div>
      </div>

    </div>
  );
}