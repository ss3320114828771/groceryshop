import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20 px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
          HAFZ SAJID SYED
        </h1>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 font-semibold">
          <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link href="/product" className="hover:text-pink-400 transition">Shop</Link>
          <Link href="/cart" className="hover:text-purple-400 transition">Cart</Link>
          <Link href="/admin" className="bg-white text-black px-4 py-1 rounded-full hover:bg-yellow-400 transition">Admin</Link>
        </div>

        {/* Mobile Toggle (Simple for logic) */}
        <div className="md:hidden flex gap-3">
           <Link href="/cart" className="p-2 bg-purple-600 rounded-lg">🛒</Link>
           <button className="p-2 bg-pink-600 rounded-lg">☰</button>
        </div>
      </div>
    </nav>
  );
}