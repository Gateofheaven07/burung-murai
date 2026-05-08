"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Pencil, 
  Trash2, 
  MoreVertical,
  X,
  Upload,
  Layers,
  ChevronRight,
  ExternalLink,
  Bird,
  CheckCircle2
} from "lucide-react";
import Image from "next/image";

const initialCategories = [
  { id: 1, name: "Murai Batu Aceh", slug: "murai-batu-aceh", count: 24, status: "Active", image: "/images/categories/aceh.jpg" },
  { id: 2, name: "Murai Batu Medan", slug: "murai-batu-medan", count: 85, status: "Active", image: "/images/categories/medan.jpg" },
  { id: 3, name: "Murai Batu Borneo", slug: "murai-batu-borneo", count: 12, status: "Active", image: "/images/categories/borneo.jpg" },
  { id: 4, name: "Murai Batu Nias", slug: "murai-batu-nias", count: 8, status: "Inactive", image: "/images/categories/nias.jpg" },
  { id: 5, name: "Murai Batu Lampung", slug: "murai-batu-lampung", count: 15, status: "Active", image: "/images/categories/lampung.jpg" },
];

export default function CategoryManagementPage() {
  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState(initialCategories);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black">Kelola Kategori Burung</h1>
          <p className="text-zinc-500 font-medium mt-2">Atur dan kelola kategori burung untuk marketplace Murai Elite.</p>
        </div>
        
        <button 
          onClick={() => setShowModal(true)}
          className="btn-gold flex items-center justify-center gap-3 px-8 py-4 text-[10px] uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all"
        >
          <Plus className="h-4 w-4" />
          Tambah Kategori
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Cari kategori..." 
              className="bg-white border border-zinc-100 rounded-xl py-3 pl-12 pr-6 text-xs font-medium w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
            />
          </div>
          <button className="p-3 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors shadow-sm">
            <Filter className="h-4 w-4 text-zinc-600" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 rounded-xl">
            <Layers className="h-4 w-4 text-zinc-400" />
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{categories.length} Total Kategori</span>
          </div>
        </div>
      </div>

      {/* Category Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Nama Kategori</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Slug</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Jumlah Item</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                        <div className="h-full w-full flex items-center justify-center bg-zinc-50">
                          <Bird className="h-5 w-5 text-zinc-300" />
                        </div>
                      </div>
                      <span className="text-sm font-black text-black">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-bold text-zinc-400 font-mono">/{cat.slug}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-xs font-black text-zinc-900">{cat.count} Listings</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex justify-center">
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        cat.status === "Active" 
                          ? "bg-emerald-50 text-emerald-600" 
                          : "bg-zinc-100 text-zinc-400"
                      }`}>
                        {cat.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-gold" title="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-rose-50 rounded-lg transition-colors text-zinc-400 hover:text-rose-600" title="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-black">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Category Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-1">Manajemen Inventaris</p>
                  <h2 className="text-3xl font-black text-black tracking-tight">Tambah Kategori Baru</h2>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-zinc-50 rounded-full transition-colors"
                >
                  <X className="h-6 w-6 text-zinc-300" />
                </button>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block">Nama Kategori</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Murai Batu Medan" 
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block">Slug (URL)</label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300 text-sm">/</span>
                      <input 
                        type="text" 
                        placeholder="murai-batu-medan" 
                        className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-9 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block">Deskripsi Kategori</label>
                  <textarea 
                    rows={4}
                    placeholder="Tuliskan deskripsi singkat mengenai kategori ini..."
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block">Icon / Gambar Kategori</label>
                  <div className="border-2 border-dashed border-zinc-200 rounded-[32px] p-10 text-center hover:border-gold transition-colors group cursor-pointer">
                    <div className="h-16 w-16 bg-zinc-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      <Upload className="h-6 w-6 text-zinc-400 group-hover:text-gold transition-colors" />
                    </div>
                    <p className="text-xs font-black text-black uppercase tracking-widest mb-1">Tarik & Lepas File</p>
                    <p className="text-[10px] text-zinc-400 font-medium">PNG, JPG, SVG hingga 2MB</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-5 bg-zinc-50 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-zinc-100 hover:text-zinc-600 transition-all active:scale-95"
                >
                  Batalkan
                </button>
                <button className="flex-1 py-5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-zinc-800 shadow-xl shadow-black/10 transition-all active:scale-95">
                  Simpan Kategori
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Grid Snippet */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-black tracking-tight uppercase">Visual Preview</h2>
          <button className="text-[10px] font-black text-zinc-400 hover:text-gold transition-colors flex items-center gap-2">
            VIEW AS USER <ExternalLink className="h-4 w-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.slice(0, 3).map((cat) => (
            <div key={cat.id} className="premium-card p-6 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden">
              <div className="relative h-24 w-24 rounded-full overflow-hidden bg-zinc-50 mb-6 border-4 border-white shadow-xl">
                <div className="h-full w-full flex items-center justify-center">
                  <Bird className="h-8 w-8 text-gold opacity-40" />
                </div>
              </div>
              <h3 className="text-lg font-black text-black mb-1">{cat.name}</h3>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6">{cat.count} AVAILABLE LISTINGS</p>
              
              <div className="w-full flex items-center gap-2 pt-6 border-t border-zinc-50">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Active Status</span>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <CheckCircle2 className="h-4 w-4 text-gold" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
