"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Pencil, 
  Trash2, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import Image from "next/image";

const inventory = [
  { 
    id: "MB-1042", 
    name: "Midnight Thunder", 
    category: "Champion", 
    price: "Rp 85.000.000", 
    stock: 1, 
    status: "Active",
    image: "/images/birds/bird-1.png"
  },
  { 
    id: "MB-1045", 
    name: "Raja Medan", 
    category: "Median Premium", 
    price: "Rp 12.500.000", 
    stock: 2, 
    status: "Active",
    image: "/images/birds/bird-2.png"
  },
  { 
    id: "MB-1038", 
    name: "Saphire Tail", 
    category: "High Performance", 
    price: "Rp 35.000.000", 
    stock: 1, 
    status: "Low Stock",
    image: "/images/birds/bird-3.png"
  },
  { 
    id: "MB-1048", 
    name: "Golden Wing", 
    category: "Champion", 
    price: "Rp 75.000.000", 
    stock: 1, 
    status: "Active",
    image: "/images/birds/bird-4.png"
  },
  { 
    id: "MB-1050", 
    name: "Phantom", 
    category: "Premium Juvenile", 
    price: "Rp 8.500.000", 
    stock: 5, 
    status: "Active",
    image: "/images/birds/bird-5.png"
  },
];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black">Inventory</h1>
          <p className="text-zinc-500 font-medium mt-2">Manage your championship Murai Batu listings and categories.</p>
        </div>
        
        <button className="btn-gold flex items-center justify-center gap-3 px-8 py-4 text-[10px] uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all">
          <Plus className="h-4 w-4" />
          Add New Bird
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-zinc-100 rounded-xl py-3 pl-12 pr-6 text-xs font-medium w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
            />
          </div>
          <button className="p-3 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors shadow-sm">
            <Filter className="h-4 w-4 text-zinc-600" />
          </button>
        </div>

        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors">
          <Plus className="h-4 w-4" />
          List New Bird
        </button>
      </div>

      {/* Inventory Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Bird</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Category</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Price</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Stock</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl overflow-hidden bg-zinc-100 shrink-0 shadow-inner">
                        <Image src={item.image} alt={item.name} width={48} height={48} className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-black mb-0.5">{item.name}</p>
                        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">ID: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="inline-block px-3 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-black text-black">
                    {item.price}
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-sm font-black text-zinc-900">{item.stock}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex justify-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        item.status === "Active" 
                          ? "bg-emerald-50 text-emerald-600" 
                          : "bg-amber-50 text-amber-600"
                      }`}>
                        {item.status === "Low Stock" && <AlertCircle className="h-3 w-3" />}
                        {item.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-black" title="Edit">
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

        {/* Pagination */}
        <div className="p-8 border-t border-zinc-50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
            Showing 1 to 5 of 24 entries
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-zinc-100 rounded-lg text-zinc-400 hover:text-black transition-colors">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {[1, 2, 3].map((page) => (
              <button 
                key={page}
                className={`w-10 h-10 rounded-lg text-[10px] font-black transition-all ${
                  page === 1 
                    ? "bg-gold text-black shadow-lg shadow-gold/20" 
                    : "bg-white text-zinc-400 hover:text-black border border-zinc-100"
                }`}
              >
                {page}
              </button>
            ))}
            <button className="p-2 border border-zinc-100 rounded-lg text-zinc-400 hover:text-black transition-colors">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
