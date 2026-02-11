'use client';
import React from 'react';
import Link from 'next/link';
import { FiX, FiHome, FiShoppingBag, FiInfo, FiMail, FiUser } from 'react-icons/fi';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const navLinks = [
    { name: 'Home', href: '/', icon: <FiHome />, color: 'from-blue-400 to-indigo-600' },
    { name: 'Shop', href: '/product', icon: <FiShoppingBag />, color: 'from-yellow-400 to-orange-500' },
    { name: 'About', href: '/about', icon: <FiInfo />, color: 'from-pink-500 to-purple-600' },
    { name: 'Contact', href: '/contact', icon: <FiMail />, color: 'from-emerald-400 to-cyan-500' },
    { name: 'Admin', href: '/admin', icon: <FiUser />, color: 'from-red-500 to-pink-600' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* --- BLURRED BACKDROP --- */}
      <div 
        className="absolute inset-0 bg-[#0a0a0c]/90 backdrop-blur-2xl"
        onClick={onClose}
      />

      {/* --- MENU CONTENT --- */}
      <div className="relative h-full flex flex-col p-8">
        {/* Close Button */}
        <div className="flex justify-end mb-12">
          <button 
            onClick={onClose}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white text-3xl active:scale-90 transition-transform"
          >
            <FiX />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-4">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={onClose}
              className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-white/10 to-transparent overflow-hidden"
            >
              <div className="relative bg-[#121214] rounded-[15px] p-5 flex items-center justify-between transition-all active:bg-white/5">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center text-xl text-white shadow-lg`}>
                    {link.icon}
                  </div>
                  <span className="text-2xl font-black text-white">{link.name}</span>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500">
                  →
                </div>
                
                {/* Active/Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-active:opacity-10 transition-opacity`} />
              </div>
            </Link>
          ))}
        </nav>

        {/* --- FOOTER INFO IN MENU --- */}
        <div className="mt-auto text-center space-y-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
            Hafiz Sajid Syed Shop
          </p>
          <div className="flex justify-center gap-4 text-gray-400">
            <span className="text-xs italic">Freshness Redefined</span>
          </div>
        </div>
      </div>
    </div>
  );
}