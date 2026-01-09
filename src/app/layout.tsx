"use client";
import React, { useState } from 'react';
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Presentation, Info, ChevronLeft, ChevronRight, Cpu } from 'lucide-react';

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname(); // This helps us light up the active button

  // Helper function to check if a link is active
  const isActive = (path: string) => pathname === path;

  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a1217] flex h-screen overflow-hidden text-white`}>
        
        {/* SIDEBAR */}
        <aside className={`${isCollapsed ? 'w-20' : 'w-64'} transition-all duration-500 h-screen sticky top-0 border-r border-white/10 bg-[#0d161d]/80 backdrop-blur-xl flex flex-col p-4 z-50`}>
          
          {/* Toggle Button */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mb-10 self-center md:self-end p-2 hover:bg-white/10 rounded-xl text-gray-400 transition-all hover:text-white"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2 flex-1">
            <Link 
              href="/" 
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${isActive('/') ? 'bg-pink-500/20 text-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.2)]' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <LayoutGrid size={24} className="min-w-[24px]" />
              {!isCollapsed && <span className="font-bold uppercase tracking-widest text-xs">AI Tools</span>}
            </Link>

            <Link 
              href="/presentation" 
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${isActive('/presentation') ? 'bg-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Presentation size={24} className="min-w-[24px]" />
              {!isCollapsed && <span className="font-bold uppercase tracking-widest text-xs">Presentation</span>}
            </Link>

            <Link 
              href="/about" 
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${isActive('/about') ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Info size={24} className="min-w-[24px]" />
              {!isCollapsed && <span className="font-bold uppercase tracking-widest text-xs">About</span>}
            </Link>
          </nav>

          {/* --- SIDEBAR FOOTER (The "Small Banner") --- */}
          <div className={`mt-auto p-4 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 transition-all duration-500 ${isCollapsed ? 'items-center px-0 border-none' : ''}`}>
            {isCollapsed ? (
               <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center animate-pulse">
                  <Cpu size={18} className="text-pink-500" />
               </div>
            ) : (
              <div className="space-y-2">
                <p className="text-[10px] font-black text-pink-500 tracking-[0.2em] uppercase">AI: ANO NGA BA ITO?</p>
                <p className="text-[10px] text-gray-500 leading-tight">Unmasking the Future</p>
              </div>
            )}
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 relative overflow-y-auto">
          {/* Subtle Global Background Glows */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-[100px]" />
          </div>
          
          <div className="min-h-full">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}