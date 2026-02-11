'use client';
import React from 'react';

interface AdminStatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  isPositive: boolean;
  color: string; // Tailwind gradient classes like 'from-cyan-400 to-blue-500'
}

export default function AdminStatCard({ 
  label, 
  value, 
  icon, 
  trend, 
  isPositive, 
  color 
}: AdminStatCardProps) {
  return (
    <div className="group relative p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-500 shadow-2xl">
      {/* Glow Effect (Visible on Hover) */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${color} rounded-3xl blur opacity-0 group-hover:opacity-10 transition duration-500`} />
      
      <div className="relative bg-[#121214] rounded-[23px] p-6 h-full flex flex-col justify-between overflow-hidden">
        {/* Animated Background Shape */}
        <div className={`absolute top-[-20%] right-[-10%] w-24 h-24 bg-gradient-to-br ${color} opacity-10 blur-2xl group-hover:scale-150 transition-transform duration-700`} />

        <div className="flex justify-between items-start">
          <div className={`p-3 rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg`}>
            <span className="text-2xl">{icon}</span>
          </div>
          <div className={`flex items-center gap-1 text-sm font-bold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPositive ? '↑' : '↓'} {trend}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{label}</p>
          <h3 className="text-3xl font-black text-white mt-1 group-hover:translate-x-1 transition-transform">
            {value}
          </h3>
        </div>

        {/* Multicolored Progress Bar (Subtle) */}
        <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${color} rounded-full`} 
            style={{ width: isPositive ? '70%' : '40%' }}
          />
        </div>
      </div>
    </div>
  );
}