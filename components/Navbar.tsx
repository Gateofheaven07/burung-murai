import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-primary">MURAI<span className="text-gold">ELITE</span></span>
        </div>
        
        <div className="hidden items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] lg:flex">
          <a href="#" className="transition-colors hover:text-gold">Catalog</a>
          <a href="#" className="transition-colors hover:text-gold">About</a>
          <a href="#" className="transition-colors hover:text-gold">Marketplace</a>
          <a href="#" className="transition-colors hover:text-gold">Auctions</a>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-gold lg:block">Login</Link>
          <Link href="/register" className="btn-gold text-[10px] uppercase tracking-[0.2em] px-6 py-3">Apply for Access</Link>
          <button className="lg:hidden"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
    </nav>
  );
}
