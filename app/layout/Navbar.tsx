"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Search, Bell, User, Moon, ChevronRight, Menu } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const generateBreadcrumbs = () => {
    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    const breadcrumbs = [
      { label: 'Home', href: '/', active: pathname === '/' }
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      let label = segment.replace(/-/g, ' ');
      // Capitalize first letter
      label = label.charAt(0).toUpperCase() + label.slice(1);
      
      breadcrumbs.push({
        label: label,
        href: currentPath,
        active: index === pathSegments.length - 1
      });
    });
    return breadcrumbs;
  };

  const breadcrumbsItems = generateBreadcrumbs();

  return (
    // Tambahkan class 'sticky' dan backdrop-blur untuk efek modern
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-200/60 transition-all duration-300">
      <div className="flex items-center justify-between h-16 px-8">
        
        {/* Bagian Kiri: Breadcrumbs */}
        <div className="flex items-center gap-4">
          {/* Mobile Toggle (Hidden in Desktop) - Optional */}
          <button className="lg:hidden p-2 -ml-2 text-gray-600">
             <Menu size={20} />
          </button>

          <nav className="hidden md:flex items-center text-sm font-medium">
            {breadcrumbsItems.map((item, index) => (
              <div key={index} className="flex items-center">
                {index > 0 && <ChevronRight size={14} className="mx-2 text-gray-400" />}
                
                {item.active ? (
                  <span className="bg-red-900 text-white shadow-md shadow-red-200 font-bold bg-gray-100 px-3 py-1 rounded-full">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="text-gray-500 hover:text-red-900 transition-colors">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Bagian Kanan: Actions */}
        <div className="flex items-center gap-3">
          
          {/* Search Bar yang lebih modern */}
          <div className="hidden md:flex relative group">
            <input 
              type="text" 
              placeholder="Cari sesuatu..." 
              className="pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm w-48 focus:w-64 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-900 focus:bg-white placeholder:text-gray-400" 
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-900 transition-colors" size={16} />
          </div>

          <div className="h-6 w-px bg-gray-200 mx-2"></div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-full transition-colors relative">
               <Bell size={20} />
               <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            <button className="p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-full transition-colors">
               <Moon size={20} />
            </button>
            
            <button className="p-1 pl-2 pr-1 ml-1 flex items-center gap-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-all cursor-pointer">
               <div className="w-7 h-7 bg-red-900 rounded-full flex items-center justify-center text-white text-xs">A</div>
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}