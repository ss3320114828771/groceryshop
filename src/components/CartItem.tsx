'use client';
import React from 'react';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';

interface CartItemProps {
  id: number;
  name: string;
  price: number;
  qty: number;
  img: string;
  color: string;
}

export default function CartItem({ name, price, qty, img, color }: CartItemProps) {
  return (
    <div className="group relative p-[1px] rounded-3xl bg-gradient-to-r from-white/10 to-transparent hover:from-white/20 transition-all duration-500 shadow-xl">
      {/* 3D Glow on Hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-[24px] blur opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
      
      <div className="relative bg-[#121214] rounded-[23px] p-4 flex flex-col sm:flex-row items-center gap-6">
        
        {/* --- PRODUCT IMAGE BOX --- */}
        <div className={`relative w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br ${color} p-1 shadow-lg`}>
          <img 
            src={img} 
            alt={name} 
            className="w-full h-full object-cover rounded-xl transform group-hover:scale-110 transition-transform duration-500" 
          />
        </div>

        {/* --- NAME & DETAILS --- */}
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-xl font-black text-white group-hover:text-yellow-400 transition-colors">
            {name}
          </h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest font-bold mt-1">
            Premium Selection
          </p>
        </div>

        {/* --- QUANTITY CONTROLS --- */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 rounded-2xl">
          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-all active:scale-90">
            <FiMinus size={18} />
          </button>
          <span className="text-lg font-black w-6 text-center">{qty}</span>
          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-green-500/20 hover:text-green-400 transition-all active:scale-90">
            <FiPlus size={18} />
          </button>
        </div>

        {/* --- PRICE & REMOVE --- */}
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
            <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              ${(price * qty).toFixed(2)}
            </span>
          </div>
          
          {/* FIXED FiTrash2: Used size prop and flex centering in the button */}
          <button className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transform hover:rotate-12 transition-all shadow-lg flex items-center justify-center">
            <FiTrash2 size={22} />
          </button>
        </div>

      </div>
    </div>
  );
}