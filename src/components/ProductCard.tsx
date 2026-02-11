'use client';
import React from 'react';
import { FiPlus, FiHeart, FiEye } from 'react-icons/fi';

interface ProductCardProps {
  name: string;
  price: string;
  img: string;
  cat: string;
  color: string; // e.g., 'from-green-400 to-cyan-500'
}

export default function ProductCard({ name, price, img, cat, color }: ProductCardProps) {
  return (
    <div className="group relative perspective-1000">
      {/* --- GLOWING BACKGROUND (3D EFFECT) --- */}
      <div className={`absolute -inset-2 bg-gradient-to-br ${color} rounded-[40px] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
      
      {/* --- MAIN CARD BODY --- */}
      <div className="relative bg-[#121214] border border-white/5 rounded-[35px] p-5 overflow-hidden transition-all duration-500 transform group-hover:rotate-x-6 group-hover:rotate-y-2 group-hover:-translate-y-2 shadow-2xl">
        
        {/* --- IMAGE CONTAINER --- */}
        <div className="relative h-60 w-full rounded-[25px] overflow-hidden mb-5">
          <img 
            src={img} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
          
          {/* Floating Category Badge */}
          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
            <span className="text-[10px] font-black uppercase tracking-widest text-white">
              {cat}
            </span>
          </div>

          {/* Quick Action Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
             {/* FIXED FiEye: Used size prop and flex centering */}
             <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-yellow-400 transition-colors shadow-xl">
                <FiEye size={20} />
             </button>
             {/* FIXED FiHeart: Used size prop and flex centering */}
             <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-pink-500 hover:text-white transition-colors shadow-xl">
                <FiHeart size={20} />
             </button>
          </div>
        </div>

        {/* --- PRODUCT INFO --- */}
        <div className="space-y-3 px-2">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500 transition-all">
              {name}
            </h3>
          </div>
          
          <p className="text-gray-500 text-sm line-clamp-2">
            Freshly sourced organic essentials from Hafiz Sajid Syed's premium selection.
          </p>

          <div className="flex items-center justify-between pt-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Best Price</span>
              <span className="text-2xl font-black text-white">${price}</span>
            </div>
            
            {/* FIXED FiPlus: Used size prop */}
            <button className={`relative overflow-hidden w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg active:scale-90 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]`}>
               <FiPlus size={28} />
               {/* Shine effect on button */}
               <div className="absolute top-0 -left-[100%] w-full h-full bg-white/20 skew-x-[30deg] group-hover:left-[100%] transition-all duration-1000" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}