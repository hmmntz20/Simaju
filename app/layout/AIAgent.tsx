"use client";

import React, { useState } from 'react';
import { Bot, X, Send } from 'lucide-react';

export default function AIAgentButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* 1. Chat Window (Muncul saat diklik) */}
      {isOpen && (
        <div className="mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header Chat */}
          <div className="bg-red-900 p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm">SIMAJU AI</h3>
                <p className="text-[10px] text-red-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body Chat (Dummy Content) */}
          <div className="h-64 bg-gray-50 p-4 overflow-y-auto space-y-3">
            {/* Pesan Bot */}
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-900 flex-shrink-0">
                <Bot size={16} />
              </div>
              <div className="bg-white p-3 rounded-r-xl rounded-bl-xl shadow-sm text-sm text-gray-700 border border-gray-100">
                Halo! Saya asisten virtual SIMAJU. Ada yang bisa saya bantu terkait jadwal kuliah atau tugas hari ini?
              </div>
            </div>

            {/* Rekomendasi Quick Actions */}
            <div className="flex flex-wrap gap-2 pl-10">
              <button className="text-xs bg-red-50 text-red-900 px-3 py-1.5 rounded-full border border-red-100 hover:bg-red-100 transition-colors">
                📅 Jadwal Hari Ini
              </button>
              <button className="text-xs bg-red-50 text-red-900 px-3 py-1.5 rounded-full border border-red-100 hover:bg-red-100 transition-colors">
                📝 Tugas Terdekat
              </button>
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ketik pesan..." 
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-900"
              />
              <button className="bg-red-900 text-white p-2 rounded-full hover:bg-red-800 transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Floating Button Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-4 py-4 rounded-full shadow-xl transition-all duration-300 border-2 border-white
          ${isOpen ? 'bg-red-900 rotate-0' : 'bg-gray-900 hover:bg-red-900 hover:scale-105'}
        `}
      >
        <div className="relative">
          {isOpen ? <X size={24} className="text-white" /> : <Bot size={24} className="text-white" />}
          {/* Notification Dot */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black"></span>
          )}
        </div>
      </button>

    </div>
  );
}