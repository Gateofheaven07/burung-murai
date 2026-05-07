import Link from "next/link";
import { Menu, ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-2xl font-black tracking-tighter text-primary">MURAI<span className="text-gold">ELITE</span></Link>
        </div>
        
        <div className="hidden items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] lg:flex">
          <Link href="/catalog" className="transition-colors hover:text-gold">Catalog</Link>
          <Link href="/about" className="transition-colors hover:text-gold">About</Link>
          <a href="#" className="transition-colors hover:text-gold">Marketplace</a>
          <a href="#" className="transition-colors hover:text-gold">Auctions</a>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 text-primary hover:text-gold transition-colors">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[8px] font-black text-black">2</span>
          </Link>
          <Link href="/dashboard" className="hidden text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-gold lg:block">Dashboard</Link>
          <Link href="/register" className="btn-gold text-[10px] uppercase tracking-[0.2em] px-6 py-3">Apply for Access</Link>
          <button className="lg:hidden"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
    </nav>
  );
}
