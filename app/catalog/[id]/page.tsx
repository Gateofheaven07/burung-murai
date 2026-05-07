"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  ChevronRight, 
  ShoppingCart, 
  ShieldCheck, 
  Play, 
  ArrowLeft,
  CheckCircle2,
  Star,
  Zap,
  Dna,
  History
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { birds } from "@/lib/data";

export default function ProductDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const bird = birds.find((b) => b.id === id) || birds[0];

  const [activeImage, setActiveImage] = useState(bird.image);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      <Navbar />

      <main>
        {/* Breadcrumbs */}
        <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-8">
          <nav className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/catalog" className="hover:text-gold transition-colors">Catalog</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-zinc-300">{bird.name}</span>
          </nav>
        </div>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Media Gallery */}
            <div className="flex-1 space-y-6">
              <div className="relative aspect-square overflow-hidden rounded-[32px] bg-zinc-900 shadow-2xl">
                <Image src={activeImage} alt={bird.name} fill className="object-cover" priority />
                <div className="absolute top-8 left-8">
                   <span className="gold-badge flex items-center gap-2">
                     <ShieldCheck className="h-4 w-4" />
                     Verified Pedigree
                   </span>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {[bird.image, "/images/birds/bird-2.png", "/images/birds/bird-3.png"].map((img, i) => (
                  <button 
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                      activeImage === img ? "border-gold scale-95" : "border-white/5 hover:border-white/20"
                    }`}
                  >
                    <Image src={img} alt="Thumbnail" fill className="object-cover opacity-60 hover:opacity-100 transition-opacity" />
                  </button>
                ))}
                <button className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/5 bg-zinc-900 flex flex-col items-center justify-center gap-2 group hover:border-gold transition-all">
                  <div className="h-10 w-10 rounded-full bg-gold/10 text-gold flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Hear Song</span>
                </button>
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="flex-1 space-y-10">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Exclusive Listing</span>
                  <div className="h-[1px] flex-1 bg-white/10"></div>
                </div>
                <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4">{bird.name}</h1>
                <div className="flex items-center gap-6">
                  <p className="text-4xl font-black text-gold tracking-tight">{bird.price}</p>
                  <span className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    Available Now
                  </span>
                </div>
              </div>

              {/* Specs Table */}
              <div className="grid grid-cols-2 gap-y-8 gap-x-12 p-8 rounded-3xl dark-surface">
                <div>
                  <p className="premium-label !mb-1">Trait / Pedigree</p>
                  <p className="text-sm font-black text-white">{bird.parentage}</p>
                </div>
                <div>
                  <p className="premium-label !mb-1">Age</p>
                  <p className="text-sm font-black text-white">{bird.age} (3x Mabung)</p>
                </div>
                <div>
                  <p className="premium-label !mb-1">Tail Length</p>
                  <p className="text-sm font-black text-white">{bird.tailLength}</p>
                </div>
                <div>
                  <p className="premium-label !mb-1">Origin</p>
                  <p className="text-sm font-black text-white">{bird.origin}</p>
                </div>
                <div>
                  <p className="premium-label !mb-1">Song Type</p>
                  <p className="text-sm font-black text-white">{bird.songType}</p>
                </div>
                <div>
                  <p className="premium-label !mb-1">Stamina</p>
                  <p className="text-sm font-black text-white">Elite Class</p>
                </div>
              </div>

              <div className="space-y-6">
                 <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="h-12 w-12 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
                       <Star className="h-6 w-6 text-gold fill-current" />
                    </div>
                    <div>
                       <p className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                          Elite Aviary Bandung
                          <CheckCircle2 className="h-3 w-3 text-gold fill-current" />
                       </p>
                       <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Platinum Breeder • 5.0 Rating</p>
                    </div>
                 </div>
                 
                 <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                   {bird.description}
                 </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                 <Button variant="gold" className="flex-1 py-6 text-xs flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
                    Reserve Now
                    <Zap className="h-4 w-4" />
                 </Button>
                 <Link href="/cart" className="flex-1">
                   <Button variant="outline" className="w-full py-6 text-xs flex items-center justify-center gap-3 border-white/10 text-white hover:bg-white/5">
                      Add to Cart
                      <ShoppingCart className="h-4 w-4" />
                   </Button>
                 </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Pedigree Chart Section */}
        <section className="bg-[#121212] py-24 border-y border-white/5">
           <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="text-center mb-16">
                 <h2 className="premium-label !text-gold mb-4">Elite Lineage</h2>
                 <h3 className="text-3xl lg:text-5xl font-black tracking-tight">Pedigree Genealogy</h3>
              </div>

              <div className="flex flex-col items-center gap-12">
                 {/* Parent Node */}
                 <div className="relative p-8 rounded-3xl dark-surface border-gold/20 shadow-[0_0_30px_rgba(212,175,55,0.1)] text-center w-72">
                    <Dna className="h-8 w-8 text-gold mx-auto mb-4" />
                    <p className="premium-label !text-[8px] !mb-1">Grand Champion</p>
                    <h4 className="text-xl font-black">"SULTAN"</h4>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-2">Original Medan Super Line</p>
                 </div>

                 {/* Connector */}
                 <div className="h-16 w-px bg-gradient-to-b from-gold to-white/10" />

                 {/* Current Bird */}
                 <div className="relative p-8 rounded-3xl bg-gold text-black shadow-[0_20px_50px_rgba(212,175,55,0.3)] text-center w-80 scale-110">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Direct Descendant</p>
                    <h4 className="text-3xl font-black tracking-tighter">{bird.name}</h4>
                    <p className="text-[10px] font-black uppercase tracking-widest mt-4 opacity-60">Verified F1 Generation</p>
                 </div>

                 {/* Successor Info */}
                 <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                    <div className="p-8 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                       <History className="h-10 w-10 text-gold/40" />
                       <div>
                          <h5 className="text-sm font-black uppercase tracking-widest">Winning History</h5>
                          <p className="text-xs text-zinc-500 mt-2 font-medium">3x Regional Champion, 2x Runner Up National Platinum Cup.</p>
                       </div>
                    </div>
                    <div className="p-8 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                       <CheckCircle2 className="h-10 w-10 text-gold/40" />
                       <div>
                          <h5 className="text-sm font-black uppercase tracking-widest">Health Certification</h5>
                          <p className="text-xs text-zinc-500 mt-2 font-medium">Full medical clearance from Avian Specialist Clinic.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Related Birds */}
        <section className="py-24">
           <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="flex items-end justify-between mb-12">
                 <div>
                    <h2 className="premium-label !text-gold mb-4">You May Also Like</h2>
                    <h3 className="text-3xl font-black tracking-tight">More from Elite Aviary</h3>
                 </div>
                 <Link href="/catalog" className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-gold transition-colors flex items-center gap-2">
                    View All <ChevronRight className="h-4 w-4" />
                 </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {birds.filter(b => b.id !== id).slice(0, 3).map((related) => (
                    <Link key={related.id} href={`/catalog/${related.id}`} className="premium-card group overflow-hidden !bg-[#121212] !border-white/5 !shadow-none hover:!border-gold/20">
                       <div className="relative aspect-[4/3] overflow-hidden">
                          <Image src={related.image} alt={related.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute top-4 right-4">
                             <span className="gold-badge text-[8px]">{related.category}</span>
                          </div>
                       </div>
                       <div className="p-6">
                          <h4 className="text-lg font-black tracking-tight">{related.name}</h4>
                          <p className="mt-4 text-xl font-black text-gold">{related.price}</p>
                       </div>
                    </Link>
                 ))}
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
