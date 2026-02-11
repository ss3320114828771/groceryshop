import React from 'react';

export default function AboutPage() {
  const values = [
    { title: "Organic Quality", desc: "Hand-picked fresh produce from local farms.", color: "from-green-500 to-emerald-700" },
    { title: "Fast Delivery", desc: "From our shelves to your door in 30 minutes.", color: "from-blue-500 to-cyan-600" },
    { title: "Best Prices", desc: "Premium groceries that don't break the bank.", color: "from-purple-500 to-pink-600" }
  ];

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-white overflow-hidden pb-20">
      {/* Background poly-featured glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px]" />

      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Our Story
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Hafiz Sajid Syed Grocery Shop started with a simple mission: to provide the freshest, 
            highest quality groceries to our community with a touch of modern convenience.
          </p>
        </div>

        {/* --- 3D INTERACTIVE CARD SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="/n3.jpeg" 
                alt="Inside the shop" 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-yellow-400 italic">"Quality you can trust, Service you deserve."</h2>
            <p className="text-gray-300 text-lg">
              We believe that grocery shopping shouldn't be a chore. That's why we've integrated 
              advanced technology with traditional customer service. Whether you visit us in-store 
              or order through our advanced Next.js platform, you get the same premium experience.
            </p>
            <div className="flex gap-4">
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center flex-1">
                  <span className="block text-3xl font-bold text-blue-400">10k+</span>
                  <span className="text-xs uppercase text-gray-500">Happy Customers</span>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center flex-1">
                  <span className="block text-3xl font-bold text-pink-500">24/7</span>
                  <span className="text-xs uppercase text-gray-500">Online Support</span>
               </div>
            </div>
          </div>
        </div>

        {/* --- MULTICOLORED VALUES BOXES --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, i) => (
            <div 
              key={i} 
              className={`p-8 rounded-3xl bg-gradient-to-br ${val.color} transform hover:-translate-y-2 transition-all duration-300 shadow-xl`}
            >
              <h3 className="text-2xl font-black mb-4">{val.title}</h3>
              <p className="text-white/80">{val.desc}</p>
            </div>
          ))}
        </div>

        {/* --- CALL TO ACTION --- */}
        <div className="mt-24 p-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600">
           <div className="bg-[#0a0a0c] rounded-[22px] p-10 text-center">
              <h2 className="text-3xl font-bold mb-4">Want to join our journey?</h2>
              <p className="text-gray-400 mb-8">Visit our shop or explore our latest products online today.</p>
              <button className="px-12 py-4 bg-white text-black font-black rounded-full hover:bg-yellow-400 hover:scale-110 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Shop Now
              </button>
           </div>
        </div>
      </section>
    </div>
  );
}