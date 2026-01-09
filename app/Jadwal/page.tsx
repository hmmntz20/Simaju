"use client";

import React from 'react';
import Link from 'next/link';
import { coursesData } from '../lib/data'; // Import data dummy

export default function JadwalPage() {
  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      
      {/* Banner */}
      <div className="border-l-4 border-red-900 bg-white p-6 shadow-sm rounded-r-lg">
        <h1 className="text-2xl font-bold text-gray-800">Jadwal Perkuliahan</h1>
        <p className="text-gray-500 mt-1">
          Semester Genap 2025/2026 - <span className="text-red-900 font-semibold">Reguler</span>
        </p>
      </div>
      
      {/* Filter */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded border border-gray-200 shadow-sm">
          <input type="checkbox" className="w-4 h-4 text-red-900 rounded border-gray-300 focus:ring-red-900" />
          <label className="text-sm font-medium text-gray-600">Tampilkan hanya hari ini</label>
        </div>
      </div>

      {/* Grid Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coursesData.map((course) => (
          <Link href={`/Jadwal/${course.slug}`} key={course.id} className="block group h-full">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-red-900 transition-all duration-300 h-full flex flex-col relative">
              
              {/* Status Badge */}
              <div className="absolute top-3 right-3 z-10">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${course.status === 'ON-SITE' ? 'bg-white text-black border-black' : 'bg-red-900 text-white border-red-900'}`}>
                    {course.status}
                </span>
              </div>

              {/* Card Header (Image Placeholder) */}
              <div className="h-32 bg-gray-100 relative group-hover:bg-red-50 transition-colors flex items-center justify-center">
                  <div className="text-center">
                      <p className="text-3xl font-black text-gray-200 group-hover:text-red-200 transition-colors">{course.code}</p>
                  </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4">
                    <p className="text-xs font-bold text-red-900 tracking-wider mb-1">{course.sks} SKS</p>
                    <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-red-900 transition-colors">{course.name}</h3>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <span>🕒 {course.time.split(',')[0]}</span>
                        </div>
                        <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-xs">{course.room.split('||')[0]}</span>
                    </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}