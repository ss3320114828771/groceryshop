'use client';
import React from 'react';
import { 
  FiBox, 
  FiShoppingCart, 
  FiUsers, 
  FiTrendingUp, 
  FiPlus, 
  FiSettings 
} from 'react-icons/fi';

export default function AdminDashboard() {
  const stats = [
    { label: "Total Revenue", value: "$54,230", icon: <FiTrendingUp size={24} />, color: "from-green-400 to-cyan-500", shadow: "shadow-green-500/20" },
    { label: "Active Orders", value: "128", icon: <FiShoppingCart size={24} />, color: "from-blue-500 to-indigo-600", shadow: "shadow-blue-500/20" },
    { label: "Products", value: "432", icon: <FiBox size={24} />, color: "from-purple-500 to-pink-600", shadow: "shadow-purple-500/20" },
    { label: "New Customers", value: "1,204", icon: <FiUsers size={24} />, color: "from-orange-400 to-red-500", shadow: "shadow-orange-500/20" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white p-4 md:p-8">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-500">Welcome back, Hafiz Sajid Syed.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl font-bold text-black hover:scale-105 transition-transform shadow-lg shadow-orange-500/20 group">
          {/* FIXED FiPlus: Wrapped in span for layout control */}
          <span className="flex items-center justify-center">
            <FiPlus size={20} />
          </span> 
          Add New Product
        </button>
      </div>

      {/* --- STATS GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className={`relative group p-6 rounded-3xl bg-[#121214] border border-white/5 overflow-hidden hover:border-white/20 transition-all ${stat.shadow} shadow-2xl`}>
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 blur-2xl group-hover:opacity-30 transition-opacity`} />
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 text-white shadow-inner`}>
              {stat.icon}
            </div>
            <p className="text-gray-400 font-medium">{stat.label}</p>
            <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* --- RECENT PRODUCTS TABLE --- */}
      <div className="relative p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent">
        <div className="bg-[#121214] rounded-[23px] overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h2 className="text-xl font-bold">Recent Inventory</h2>
            {/* FIXED FiSettings: Applied rotation to a wrapper div to avoid component props errors */}
            <div className="text-gray-500 cursor-pointer hover:rotate-90 transition-transform duration-500 flex items-center justify-center p-1">
               <FiSettings size={20} />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 uppercase text-xs tracking-widest">
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: "Organic Apples", cat: "Fruits", stock: 45, price: "$4.99", status: "In Stock", color: "text-green-400" },
                  { name: "Fresh Milk", cat: "Dairy", stock: 12, price: "$2.50", status: "Low Stock", color: "text-yellow-400" },
                  { name: "Whole Wheat Bread", cat: "Bakery", stock: 0, price: "$3.00", status: "Out of Stock", color: "text-red-400" },
                ].map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4 font-semibold group-hover:text-yellow-400 transition-colors">{item.name}</td>
                    <td className="px-6 py-4 text-gray-400">{item.cat}</td>
                    <td className="px-6 py-4 text-gray-400">{item.stock} units</td>
                    <td className="px-6 py-4 font-bold text-white">{item.price}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold bg-white/5 ${item.color}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}