import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c] selection:bg-gold selection:text-black font-sans">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-24 lg:py-32">
          <div className="absolute inset-0 opacity-30">
            <Image 
              src="/images/hero.png" 
              alt="Background" 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white lg:text-7xl">
                Pusat Burung Murai Batu <span className="text-gold">Berkualitas</span>
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-zinc-300">
                Koleksi eksklusif Murai Batu dengan silsilah juara. Kesehatan terjamin, kualitas kontes, dan sertifikasi resmi untuk para kolektor dan peternak profesional.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button variant="gold" className="h-14 px-8 text-sm">Mulai Koleksi</Button>
                <Link href="/catalog">
                  <Button variant="outline" className="h-14 px-8 text-sm">Lihat Katalog</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="premium-card p-10 text-center flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-8 text-xl font-black uppercase tracking-tight">Burung Sehat</h3>
                <p className="mt-4 text-surface-variant text-sm leading-relaxed">Garansi kesehatan penuh dengan perawatan standar medis hewan tertinggi.</p>
              </div>
              <div className="premium-card p-10 text-center flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-8 text-xl font-black uppercase tracking-tight">Sertifikat Jelas</h3>
                <p className="mt-4 text-surface-variant text-sm leading-relaxed">Silsilah keturunan terverifikasi dan dokumentasi lengkap untuk setiap transaksi.</p>
              </div>
              <div className="premium-card p-10 text-center flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <Truck className="h-8 w-8" />
                </div>
                <h3 className="mt-8 text-xl font-black uppercase tracking-tight">Pengiriman Aman</h3>
                <p className="mt-4 text-surface-variant text-sm leading-relaxed">Protokol pengiriman khusus hewan hidup yang menjamin keselamatan dan kenyamanan.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-gray-sophisticated py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Kategori Unggulan</h2>
                <h3 className="mt-4 text-3xl font-black lg:text-4xl tracking-tight">Varian Murai Batu Terbaik</h3>
              </div>
              <a href="#" className="flex items-center gap-2 font-black transition-colors hover:text-gold uppercase tracking-[0.2em] text-[10px]">
                Lihat Semua <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {['Medan', 'Nias', 'Aceh', 'Borneo'].map((cat) => (
                <div key={cat} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-primary shadow-premium transition-all duration-500 hover:shadow-premium-hover">
                  <Image src="/images/hero.png" alt={cat} fill className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gold">Murai Batu</p>
                    <h4 className="mt-2 text-2xl font-black text-white tracking-tight">{cat}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Exclusive Collection Section */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
             <div className="text-center">
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Koleksi Eksklusif</h2>
                <h3 className="mt-4 text-3xl font-black lg:text-5xl tracking-tight">Edisi Terbatas Hari Ini</h3>
             </div>

             <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
                {/* Product 1 */}
                <div className="premium-card overflow-hidden flex flex-col md:flex-row min-h-[400px]">
                   <div className="relative aspect-square md:w-5/12 md:aspect-auto">
                      <Image src="/images/raja-petir.png" alt="Raja Petir" fill className="object-cover" />
                      <div className="absolute top-6 left-6">
                         <span className="gold-badge">Edisi Juara</span>
                      </div>
                   </div>
                   <div className="p-10 flex flex-col justify-between md:w-7/12">
                      <div>
                         <h4 className="text-2xl font-black tracking-tight">MB Medan "Raja Petir"</h4>
                         <p className="mt-4 text-sm text-surface-variant leading-relaxed font-medium">
                            Trah juara nasional 3 kali berturut-turut. Volume tembus, gaya tarung mewah.
                         </p>
                         <div className="mt-8 grid grid-cols-2 gap-4 border-y border-black/5 py-8">
                            <div>
                               <p className="text-[9px] font-black uppercase tracking-[0.2em] text-surface-variant">Usia</p>
                               <p className="mt-1 font-black text-lg">2.5 Tahun</p>
                            </div>
                            <div>
                               <p className="text-[9px] font-black uppercase tracking-[0.2em] text-surface-variant">Ekor</p>
                               <p className="mt-1 font-black text-lg">27 cm</p>
                            </div>
                         </div>
                      </div>
                      <div className="mt-10">
                         <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gold">Harga Penawaran</p>
                         <p className="text-3xl font-black text-primary tracking-tighter">Rp 125.000.000</p>
                         <Button variant="gold" className="mt-8 w-full py-4 text-xs">Ajukan Penawaran</Button>
                      </div>
                   </div>
                </div>

                {/* Product 2 */}
                <div className="premium-card overflow-hidden flex flex-col md:flex-row min-h-[400px]">
                   <div className="relative aspect-square md:w-5/12 md:aspect-auto">
                      <Image src="/images/bimasakti.png" alt="Bimasakti" fill className="object-cover" />
                      <div className="absolute top-6 left-6">
                         <span className="gold-badge">Super Premium</span>
                      </div>
                   </div>
                   <div className="p-10 flex flex-col justify-between md:w-7/12">
                      <div>
                         <h4 className="text-2xl font-black tracking-tight">Super Medan "Bimasakti"</h4>
                         <p className="mt-4 text-sm text-surface-variant leading-relaxed font-medium">
                            Kualitas kontes premium dengan postur ideal and mental petarung yang stabil.
                         </p>
                         <div className="mt-8 grid grid-cols-2 gap-4 border-y border-black/5 py-8">
                            <div>
                               <p className="text-[9px] font-black uppercase tracking-[0.2em] text-surface-variant">Usia</p>
                               <p className="mt-1 font-black text-lg">18 Bulan</p>
                            </div>
                            <div>
                               <p className="text-[9px] font-black uppercase tracking-[0.2em] text-surface-variant">Ekor</p>
                               <p className="mt-1 font-black text-lg">22 cm</p>
                            </div>
                         </div>
                      </div>
                      <div className="mt-10">
                         <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gold">Harga Penawaran</p>
                         <p className="text-3xl font-black text-primary tracking-tighter">Rp 45.000.000</p>
                         <Button variant="gold" className="mt-8 w-full py-4 text-xs">Ajukan Penawaran</Button>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="relative overflow-hidden bg-primary py-32 text-center">
           <div className="absolute inset-0 opacity-10 bg-[url('/images/hero.png')] bg-cover bg-center mix-blend-overlay" />
           <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="text-3xl font-black text-white lg:text-6xl tracking-tight leading-tight">Siap Memiliki Murai Batu <br className="hidden lg:block" /> <span className="text-gold">Impian Anda?</span></h2>
              <p className="mt-8 text-xl text-zinc-400 font-medium">Konsultasikan kebutuhan koleksi Anda dengan tim ahli kami secara gratis.</p>
              <Button variant="gold" className="mt-12 h-20 px-16 text-sm shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:scale-105">Hubungi via WhatsApp</Button>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
