"use client";

import React, { useState } from 'react';
import { eventsData } from '@/app/lib/data';
import { Calendar, MapPin, Clock, Tag, ChevronRight, Star } from 'lucide-react';

export default function EventPage() {
  const [filter, setFilter] = useState('Semua');
  
  // Ambil daftar kategori unik
  const categories = ['Semua', ...Array.from(new Set(eventsData.map(e => e.category)))];

  // Filter Event
  const filteredEvents = filter === 'Semua' 
    ? eventsData 
    : eventsData.filter(e => e.category === filter);

  // Pisahkan Event Utama (Featured) & Event Lainnya
  const featuredEvent = filteredEvents.find(e => e.isFeatured);
  const regularEvents = filteredEvents.filter(e => e.id !== featuredEvent?.id);

  // Helper Format Tanggal
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', { 
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
    });
  };

  const getMonth = (dateString: string) => new Date(dateString).toLocaleString('id-ID', { month: 'short' });
  const getDate = (dateString: string) => new Date(dateString).getDate();

  return (
    <div className="p-8 w-full space-y-8 animate-in fade-in duration-500 pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-gray-200 pb-6 gap-4">
         <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Event Kampus</h1>
            <p className="text-lg text-gray-500">Linimasa kegiatan dan acara universitas.</p>
         </div>

         {/* Filter Kategori */}
         <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {categories.map((cat) => (
               <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all
                     ${filter === cat 
                        ? 'bg-red-900 text-white shadow-md' 
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}
                  `}
               >
                  {cat}
               </button>
            ))}
         </div>
      </div>

      {/* FEATURED EVENT (HIGHLIGHT) */}
      {featuredEvent && filter === 'Semua' && (
        <div className="relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer">
           <div className={`absolute inset-0 ${featuredEvent.poster_color} opacity-90 mix-blend-multiply`}></div>
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
           
           {/* Background Image Placeholder */}
           <div className={`h-80 w-full ${featuredEvent.poster_color}`}></div>

           <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-flex items-center gap-1">
                 <Star size={12} fill="black" /> Featured Event
              </span>
              <h2 className="text-4xl font-black text-white mb-2 leading-tight">{featuredEvent.title}</h2>
              <div className="flex flex-wrap gap-4 text-white/90 text-sm font-medium">
                 <span className="flex items-center gap-2"><Calendar size={16}/> {formatDate(featuredEvent.date)}</span>
                 <span className="flex items-center gap-2"><Clock size={16}/> {featuredEvent.time}</span>
                 <span className="flex items-center gap-2"><MapPin size={16}/> {featuredEvent.location}</span>
              </div>
           </div>
        </div>
      )}

      {/* TIMELINE LIST */}
      <div className="space-y-6">
         <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={16} /> Agenda Mendatang
         </h3>

         <div className="grid grid-cols-1 gap-4">
            {regularEvents.length > 0 ? (
               regularEvents.map((event) => (
                  <div key={event.id} className="group bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-all flex flex-col md:flex-row gap-6 items-start md:items-center">
                     
                     {/* Tanggal Badge */}
                     <div className="flex-shrink-0 flex md:flex-col items-center justify-center bg-gray-50 border border-gray-200 rounded-2xl w-full md:w-20 h-16 md:h-20 text-gray-800 gap-2 md:gap-0">
                        <span className="text-xs font-bold uppercase text-red-600">{getMonth(event.date)}</span>
                        <span className="text-2xl md:text-3xl font-black">{getDate(event.date)}</span>
                     </div>

                     {/* Detail Event */}
                     <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                           <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${event.poster_color.replace('bg-', 'text-').replace('500', '600')} bg-white border-gray-200`}>
                              {event.category}
                           </span>
                           <span className="text-xs text-gray-400 font-medium">• {event.organizer}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-900 transition-colors mb-2">
                           {event.title}
                        </h3>
                        <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-sm text-gray-500">
                           <span className="flex items-center gap-1.5"><Clock size={14}/> {event.time}</span>
                           <span className="flex items-center gap-1.5"><MapPin size={14}/> {event.location}</span>
                        </div>
                     </div>

                     {/* Action Button */}
                     <div className="w-full md:w-auto">
                        <button className="w-full px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-900 hover:text-white transition-colors text-sm font-bold flex items-center justify-center gap-2 group-hover:border-gray-900">
                           Detail <ChevronRight size={16} />
                        </button>
                     </div>
                  </div>
               ))
            ) : (
               <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                  <p className="text-gray-500 font-medium">Tidak ada event untuk kategori ini.</p>
               </div>
            )}
         </div>
      </div>

    </div>
  );
}