import React from 'react';
import Link from 'next/link';

export default function CartPage() {
  // Mock data - In a real app, this would come from your 'lib' folder or state
  const cartItems = [
    { id: 1, name: 'Organic Apples', price: 12.99, qty: 2, img: '/n1.jpeg', color: 'from-green-400 to-cyan-500' },
    { id: 2, name: 'Daily Bakery Bread', price: 4.50, qty: 1, img: '/n3.jpeg', color: 'from-yellow-400 to-orange-500' },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-white pt-24 pb-20 px-4 md:px-8 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-[-5%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-black mb-10 bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">
          Your Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* --- CART ITEMS LIST (Left Side) --- */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="group relative p-[1px] rounded-3xl bg-gradient-to-r from-white/10 to-transparent hover:from-white/20 transition-all duration-500"
                >
                  <div className="bg-[#121214] rounded-[23px] p-4 flex flex-col sm:flex-row items-center gap-6">
                    {/* Product Image */}
                    <div className={`relative w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br ${item.color} p-1`}>
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl font-bold group-hover:text-yellow-400 transition-colors">{item.name}</h3>
                      <p className="text-gray-500 text-sm">Hafiz Sajid Syed Premium</p>
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex items-center gap-6">
                      <div className="flex items-center bg-white/5 rounded-xl px-3 py-1 border border-white/10">
                        <button className="text-xl hover:text-yellow-400 transition-colors">-</button>
                        <span className="mx-4 font-bold">{item.qty}</span>
                        <button className="text-xl hover:text-yellow-400 transition-colors">+</button>
                      </div>
                      <span className="text-xl font-black text-white">${(item.price * item.qty).toFixed(2)}</span>
                    </div>

                    {/* Delete */}
                    <button className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/20">
                <p className="text-gray-500">Your cart is empty.</p>
                <Link href="/product" className="text-yellow-400 mt-4 inline-block hover:underline underline-offset-4">Continue Shopping</Link>
              </div>
            )}
          </div>

          {/* --- SUMMARY SIDEBAR (Right Side) --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-[1px] rounded-3xl bg-gradient-to-br from-white/20 via-transparent to-white/5 shadow-2xl">
              <div className="bg-[#121214] backdrop-blur-xl rounded-[23px] p-8">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span className="text-green-400 font-bold">FREE</span>
                  </div>
                  <div className="border-t border-white/5 pt-4 flex justify-between">
                    <span className="text-xl font-bold">Total</span>
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 rounded-2xl font-black text-black text-lg hover:scale-[1.03] active:scale-95 transition-all shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                  Proceed to Checkout
                </button>
                
                <p className="text-center text-xs text-gray-500 mt-6 uppercase tracking-widest">
                  Secure Checkout by Hafiz Sajid
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}