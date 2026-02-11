'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  FiGrid, 
  FiBox, 
  FiShoppingCart, 
  FiUsers, 
  FiSettings, 
  FiLogOut,
  FiHome
} from 'react-icons/fi';

export default function AdminSidebar() {
  const pathname = usePathname();

  // We define icons as components rather than pre-rendered elements to avoid cloning errors
  const menuItems = [
    { name: 'Dashboard', Icon: FiGrid, path: '/admin' },
    { name: 'Inventory', Icon: FiBox, path: '/admin/products' },
    { name: 'Orders', Icon: FiShoppingCart, path: '/admin/orders' },
    { name: 'Customers', Icon: FiUsers, path: '/admin/users' },
    { name: 'Settings', Icon: FiSettings, path: '/admin/settings' },
  ];

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden lg:flex flex-col w-72 min-h-screen bg-[#0f0f12] border-r border-white/5 sticky top-0 p-6">
        <div className="mb-10 px-2">
          <h2 className="text-xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            ADMIN PANEL
          </h2>
          <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">Sajid Syed Grocery</p>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map(({ name, Icon, path }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={name}
                href={path}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                  isActive 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className={`flex items-center justify-center transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:rotate-12'}`}>
                  <Icon size={22} />
                </span>
                <span className="font-bold">{name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-white/5 space-y-2">
          <Link href="/" className="flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-yellow-400 transition-colors group">
            <span className="group-hover:-translate-x-1 transition-transform flex items-center justify-center">
              <FiHome size={20} />
            </span> 
            <span>Back to Store</span>
          </Link>
          <button className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-2xl transition-all group">
            <span className="group-hover:translate-x-1 transition-transform flex items-center justify-center">
              <FiLogOut size={20} />
            </span> 
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* --- MOBILE BOTTOM NAVIGATION --- */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 z-[100] bg-[#121214]/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-2 shadow-2xl">
        <div className="flex justify-around items-center">
          {menuItems.slice(0, 4).map(({ name, Icon, path }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={name}
                href={path}
                className={`p-4 rounded-2xl transition-all flex items-center justify-center ${
                  isActive 
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-black scale-110 shadow-lg' 
                  : 'text-gray-500'
                }`}
              >
                <span className="flex items-center justify-center">
                  {/* NO CLONING: Just pass the size prop to the Icon component directly */}
                  <Icon size={26} />
                </span>
              </Link>
            );
          })}
          <Link href="/admin/settings" className="p-4 text-gray-500 hover:text-white transition-colors flex items-center justify-center">
            <FiSettings size={26} />
          </Link>
        </div>
      </nav>
    </>
  );
}