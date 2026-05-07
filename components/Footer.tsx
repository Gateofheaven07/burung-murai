export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-4">
          <div className="lg:col-span-2">
             <span className="text-3xl font-black tracking-tighter text-primary">MURAI<span className="text-gold">ELITE</span></span>
             <p className="mt-8 max-w-xs text-sm leading-relaxed text-surface-variant font-medium">
                Pusat lelang dan marketplace Murai Batu kelas kejuaraan. Kami mengutamakan kualitas, silsilah, dan integritas dalam setiap transaksi.
             </p>
          </div>
          <div>
             <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Navigation</h4>
             <ul className="mt-8 space-y-4 text-xs font-bold uppercase tracking-widest text-surface-variant">
                <li><a href="#" className="hover:text-gold transition-colors">Catalog</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Marketplace</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Auctions</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Breeding Standards</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Support</h4>
             <ul className="mt-8 space-y-4 text-xs font-bold uppercase tracking-widest text-surface-variant">
                <li><a href="#" className="hover:text-gold transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Shipping Guide</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
             </ul>
          </div>
        </div>
        <div className="mt-20 border-t border-black/5 pt-10 text-center text-[10px] font-black uppercase tracking-[0.4em] text-surface-variant/60">
           © 2024 Murai Elite Championship Marketplace. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
