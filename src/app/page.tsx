export default function Home() {
  const images = ['n1.jpeg', 'n2.jpeg', 'n3.jpeg', 'n4.jpeg', 'n5.jpeg'];

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-20 w-72 h-72 poly-bg rounded-full"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 poly-bg rounded-full bg-blue-500"></div>

      <section className="max-w-7xl mx-auto px-6 pt-20 flex flex-col items-center">
        <h2 className="text-5xl md:text-8xl font-extrabold text-center mb-6 animate-float">
          Freshness <span className="text-yellow-400">Delivered</span>
        </h2>
        
        {/* 3D Boxed Animated Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
          {images.map((img, idx) => (
            <div key={idx} className="group relative perspective-1000">
              <div className="relative transform transition-all duration-500 group-hover:rotate-y-12 group-hover:scale-105 border-4 border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <img src={img} alt="Grocery" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button className="w-full py-2 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-xl font-bold">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Multi-colored Buttons Section */}
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          <button className="px-8 py-4 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:scale-110 transition rounded-2xl font-bold">Directions</button>
          <button className="px-8 py-4 bg-green-600 shadow-[0_0_20px_rgba(22,163,74,0.5)] hover:scale-110 transition rounded-2xl font-bold">Quick Shop</button>
          <button className="px-8 py-4 bg-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.5)] hover:scale-110 transition rounded-2xl font-bold">Support</button>
        </div>
      </section>
    </main>
  );
}