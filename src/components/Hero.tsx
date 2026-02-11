'use client';
import React from 'react';
import { FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import Button from './Button';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6 py-20">
      {/* --- ADVANCED BACKGROUND MESH --- */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-yellow-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* --- LEFT CONTENT: TEXT & CTA --- */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent uppercase tracking-[0.2em]">
              Premium Grocery Experience
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-white">
            Freshness <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
              Redefined.
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Welcome to <span className="text-white font-bold">Hafiz Sajid Syed Shop</span>. 
            Discover organic produce, premium cuts, and daily essentials delivered with 
            advanced speed and style.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center gap-2">
              Start Shopping 
              {/* FIXED FiShoppingBag: Use size prop instead of className */}
              <FiShoppingBag size={20} />
            </Button>
            <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center gap-2">
              View Deals 
              {/* FIXED FiArrowRight: Use size prop instead of className */}
              <FiArrowRight size={20} />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center lg:justify-start gap-8 pt-8 border-t border-white/5">
            <div>
              <p className="text-2xl font-black text-white">100%</p>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Organic</p>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div>
              <p className="text-2xl font-black text-white">24/7</p>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Delivery</p>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div>
              <p className="text-2xl font-black text-white">50k+</p>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Customers</p>
            </div>
          </div>
        </div>

        {/* --- RIGHT CONTENT: 3D FLOATING IMAGE --- */}
        <div className="relative group perspective-1000">
          <div className="relative transform transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-6">
            
            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-[40px] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
            
            <div className="relative rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-[#121214] p-4">
              <img 
                src="/n1.jpeg" 
                alt="Premium Grocery" 
                className="w-full h-auto rounded-[30px] object-cover animate-float"
              />
              
              <div className="absolute top-10 -left-6 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl animate-bounce-slow">
                 <p className="text-xs font-bold text-yellow-400">🔥 Top Rated</p>
                 <p className="text-white font-black text-sm">Farm Fresh</p>
              </div>

              <div className="absolute bottom-10 -right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl animate-float-delayed">
                 <p className="text-xs font-bold text-green-400">✅ Verified</p>
                 <p className="text-white font-black text-sm">Best Price</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}