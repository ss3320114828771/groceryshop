'use client';
import React, { useState } from 'react';
import { FiSearch, FiShoppingCart, FiPlus } from 'react-icons/fi';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Fruits', 'Dairy', 'Bakery', 'Meat', 'Spices'];

  const products = [
    { id: 1, name: 'Fresh Apples', cat: 'Fruits', price: '4.99', img: '/n1.jpeg', color: 'from-green-400 to-emerald-600' },
    { id: 2, name: 'Organic Milk', cat: 'Dairy', price: '3.50', img: '/n2.jpeg', color: 'from-blue-400 to-indigo-600' },
    { id: 3, name: 'Artisan Bread', cat: 'Bakery', price: '5.00', img: '/n3.jpeg', color: 'from-yellow-400 to-orange-600' },
    { id: 4, name: 'Pure Turmeric', cat: 'Spices', price: '2.99', img: '/n4.jpeg', color: 'from-red-400 to-pink-600' },
    { id: 5, name: 'Prime Beef', cat: 'Meat', price: '15.99', img: '/n5.jpeg', color: 'from-purple-500 to-indigo-800' },
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.cat === activeCategory);

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-white pt-24 pb-20 px-4 md:px-8">
      {/* Background poly-featured glows */}
      <div className="absolute top-20 left-[-10%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-[-10%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- HEADER & SEARCH --- */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">
            Our Market
          </h1>
          <div className="relative w-full md:w-96 group">
            {/* FIXED SEARCH ICON: Used size prop instead of className for dimensions */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-yellow-400 transition-colors pointer-events-none">
                <FiSearch size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search fresh groceries..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-yellow-500/50 transition-all backdrop-blur-md"
            />
          </div>
        </div>

        {/* --- CATEGORY FILTER --- */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2 rounded-xl font-bold transition-all duration-300 border ${
                activeCategory === cat 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black border-transparent scale-110 shadow-lg shadow-orange-500/20' 
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- PRODUCT GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative">
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${product.color} rounded-[32px] blur opacity-0 group-hover:opacity-30 transition duration-500`}></div>
              
              <div className="relative bg-[#121214] border border-white/5 rounded-[30px] p-4 overflow-hidden h-full flex flex-col">
                <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-4">
                   <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                   />
                   <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                      <span className="text-xs font-bold text-yellow-400">{product.cat}</span>
                   </div>
                </div>

                <div className="flex-1 px-2">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-yellow-400 transition-colors">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-snug">Premium quality selection by Hafiz Sajid Syed.</p>
                </div>

                <div className="flex items-center justify-between p-2 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Price</span>
                    <span className="text-2xl font-black text-white">${product.price}</span>
                  </div>
                  {/* FIXED PLUS ICON: size prop used for consistency */}
                  <button className={`p-4 rounded-2xl bg-gradient-to-br ${product.color} text-white shadow-lg transform active:scale-90 transition-all hover:rotate-12 flex items-center justify-center`}>
                    <FiPlus size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- MOBILE FLOAT CART ICON --- */}
        <div className="fixed bottom-8 right-8 z-50 md:hidden">
          <div className="relative">
            <button className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black shadow-2xl shadow-orange-500/40 border-4 border-[#0a0a0c]">
              <FiShoppingCart size={28} />
            </button>
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-black text-xs font-black rounded-full flex items-center justify-center">
              0
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}