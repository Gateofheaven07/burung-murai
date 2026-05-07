"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Filter, ShoppingCart, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { birds } from "@/lib/data";

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c] font-sans">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-6">Filters</h3>
              
              <div className="space-y-6">
                {/* Category Filter */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest mb-4">Category</h4>
                  <div className="space-y-3">
                    {["Medan", "Nias", "Borneo"].map((cat) => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                        <div 
                          onClick={() => toggleCategory(cat)}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            selectedCategories.includes(cat) 
                              ? "bg-black border-black" 
                              : "border-black/10 group-hover:border-gold"
                          }`}
                        >
                          {selectedCategories.includes(cat) && <div className="w-2 h-2 bg-white rounded-sm" />}
                        </div>
                        <span className="text-sm font-bold text-surface-variant group-hover:text-black transition-colors">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest mb-4">Price Range</h4>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-surface-variant">$</span>
                      <input 
                        type="text" 
                        placeholder="Min" 
                        className="w-full pl-7 pr-3 py-2 bg-white border border-black/5 rounded-md text-sm font-bold focus:outline-none focus:border-gold"
                      />
                    </div>
                    <span className="text-black/20">—</span>
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-surface-variant">$</span>
                      <input 
                        type="text" 
                        placeholder="Max" 
                        className="w-full pl-7 pr-3 py-2 bg-white border border-black/5 rounded-md text-sm font-bold focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                </div>

                {/* Age Filter */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest mb-4">Age</h4>
                  <div className="space-y-3">
                    {["Under 1 Year", "1 - 2 Years", "Over 2 Years"].map((age) => (
                      <label key={age} className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" name="age" className="hidden" />
                        <div className="w-5 h-5 rounded-full border-2 border-black/10 flex items-center justify-center group-hover:border-gold transition-all">
                          <div className="w-2 h-2 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-sm font-bold text-surface-variant group-hover:text-black transition-colors">{age}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="relative mb-12">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-surface-variant" />
              <input 
                type="text" 
                placeholder="Search catalog..." 
                className="w-full pl-16 pr-6 py-5 bg-white shadow-premium rounded-full text-sm font-medium focus:outline-none focus:shadow-premium-hover transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Bird Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {birds.map((bird) => (
                <div key={bird.id} className="premium-card group overflow-hidden">
                  {/* Image Section */}
                  <Link href={`/catalog/${bird.id}`} className="relative aspect-[4/3] block overflow-hidden">
                    <Image 
                      src={bird.image} 
                      alt={bird.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Tags */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {bird.tags.map((tag) => (
                        <span key={tag} className="gold-badge text-[8px] py-1 px-3">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-black text-white tracking-tight">{bird.name}</h3>
                    </div>
                  </Link>

                  {/* Info Section */}
                  <div className="p-6">
                    <div className="flex items-end justify-between mb-6">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mb-1">Price</p>
                        <p className="text-2xl font-black tracking-tight">{bird.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-surface-variant">In Stock</p>
                        <p className="text-sm font-black">{bird.stock}</p>
                      </div>
                    </div>

                    {/* Attributes Table */}
                    <div className="grid grid-cols-3 gap-4 border-y border-black/5 py-4 mb-6">
                      <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-surface-variant mb-1">Age</p>
                        <p className="text-xs font-black">{bird.age}</p>
                      </div>
                      <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-surface-variant mb-1">Gender</p>
                        <p className="text-xs font-black">{bird.gender}</p>
                      </div>
                      <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-surface-variant mb-1">Category</p>
                        <p className="text-xs font-black">{bird.category}</p>
                      </div>
                    </div>

                    <Link href="/cart" className="w-full">
                      <Button variant="outline" className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 border-black/10 text-black hover:bg-black hover:text-white transition-all">
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 flex items-center justify-center gap-4">
              <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/5 hover:border-gold transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {[1, 2, 3, "...", 12].map((page, i) => (
                  <button 
                    key={i} 
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                      page === 1 
                        ? "bg-black text-white shadow-lg" 
                        : "hover:bg-black/5"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/5 hover:border-gold transition-colors">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
