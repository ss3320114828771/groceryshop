import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-white pt-24 pb-20 px-4 md:px-8 overflow-hidden">
      {/* --- BACKGROUND ANIMATIONS --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-gray-400 text-lg">Have questions? Hafiz Sajid Syed is here to help you 24/7.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* --- CONTACT INFO BOXES (Left Side) --- */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 shadow-xl transform hover:-translate-y-2 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <FiMapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Visit Us</h3>
                  <p className="text-blue-100">123 Grocery Lane, Fresh City, PK</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600 to-pink-700 shadow-xl transform hover:-translate-y-2 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <FiPhone size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Call Us</h3>
                  <p className="text-pink-100">+92 300 1234567</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-orange-500 to-yellow-600 shadow-xl transform hover:-translate-y-2 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <FiMail size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Email Us</h3>
                  <p className="text-orange-100">info@hafizsajidsyed.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* --- ADVANCED MULTICOLORED FORM (Right Side) --- */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-[32px] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#121214] border border-white/10 rounded-[30px] p-8 md:p-10 shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 ml-1">Your Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 ml-1">Subject</label>
                  <input type="text" placeholder="How can we help?" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-pink-500 transition-colors" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 ml-1">Message</label>
                  <textarea rows={4} placeholder="Write your message here..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-orange-500 transition-colors resize-none"></textarea>
                </div>

                {/* FIXED BUTTON AND ICON HERE */}
                <button 
                  type="submit"
                  className="w-full py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-2xl font-black text-white text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-blue-500/20"
                >
                  <FiSend size={20} /> 
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}