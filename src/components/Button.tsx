'use client';
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  type = 'button' 
}: ButtonProps) {
  
  // Advanced Multi-colored variants
  const variants = {
    primary: 'bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 text-black shadow-[0_0_20px_rgba(234,179,8,0.3)]',
    secondary: 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]',
    outline: 'bg-transparent border-2 border-white/20 text-white hover:border-yellow-400 hover:text-yellow-400',
    danger: 'bg-gradient-to-r from-red-500 to-pink-700 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        relative group overflow-hidden px-8 py-4 rounded-2xl font-black 
        uppercase tracking-widest text-sm transition-all duration-300 
        active:scale-95 hover:scale-[1.05] hover:-translate-y-1
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${className}
      `}
    >
      {/* --- 3D GLOW EFFECT --- */}
      <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 skew-y-12" />
      
      {/* --- SPARKLE/SHINE ANIMATION --- */}
      <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[25deg] group-hover:left-[150%] transition-all duration-700" />

      {/* --- BUTTON CONTENT --- */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span >

      {/* --- BOTTOM BORDER GLOW --- */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}