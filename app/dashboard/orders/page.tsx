"use client";

import React from "react";
import { 
  CreditCard, 
  Truck, 
  PackageCheck, 
  Clock, 
  ChevronRight,
  MoreVertical,
  ExternalLink
} from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Pending Payments", value: "2", icon: Clock, color: "text-zinc-400" },
  { label: "Orders in Transit", value: "3", icon: Truck, color: "text-gold" },
  { label: "Total Purchased", value: "12", icon: PackageCheck, color: "text-white", dark: true },
];

const orders = [
  { id: "#ORD-9332", bird: "Raja Petir", date: "May 06, 2024", price: "$1,200", status: "In Transit", birdImage: "/images/birds/bird-1.png" },
  { id: "#ORD-9328", bird: "Midnight Song", date: "May 02, 2024", price: "$950", status: "Delivered", birdImage: "/images/birds/bird-2.png" },
  { id: "#ORD-9315", bird: "Golden Wing", date: "April 28, 2024", price: "$600", status: "Delivered", birdImage: "/images/birds/bird-3.png" },
  { id: "#ORD-9288", bird: "Phantom", date: "April 15, 2024", price: "$1,100", status: "Cancelled", birdImage: "/images/birds/bird-5.png" },
];

const suggestions = [
  { name: "Super Medan 'Bimasakti'", category: "Competition Line", price: "$4,500", image: "/images/birds/bird-4.png" },
  { name: "Zenith Borneo", category: "Breeding Pair", price: "$800", image: "/images/birds/bird-6.png" },
];

export default function OrdersPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-primary">Welcome back, Alexander</h1>
          <p className="mt-2 text-zinc-500 font-medium">You have 3 orders in transit and 2 pending payments for this week.</p>
        </div>
        <div className="flex gap-4">
          <button className="p-3 bg-white border border-black/5 rounded-xl hover:shadow-premium transition-all">
            <CreditCard className="h-5 w-5 text-zinc-400" />
          </button>
          <button className="p-3 bg-white border border-black/5 rounded-xl hover:shadow-premium transition-all relative">
            <Clock className="h-5 w-5 text-zinc-400" />
            <span className="absolute top-0 right-0 h-3 w-3 bg-gold border-2 border-[#F5F5F5] rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i} 
              className={`p-8 rounded-3xl transition-all ${
                stat.dark 
                  ? "bg-[#0A0A0A] text-white shadow-[0_20px_40px_rgba(0,0,0,0.2)]" 
                  : "bg-white shadow-premium hover:shadow-premium-hover border border-black/5"
              }`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl mb-8 ${
                stat.dark ? "bg-gold/10 text-gold" : "bg-zinc-50 text-zinc-400"
              }`}>
                <Icon className="h-6 w-6" />
              </div>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${
                stat.dark ? "text-gold" : "text-zinc-500"
              }`}>{stat.label}</p>
              <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <section className="bg-white rounded-[32px] border border-black/5 shadow-premium overflow-hidden">
        <div className="p-8 border-b border-black/5 flex items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">Recent Orders</h2>
          <button className="text-[10px] font-black uppercase tracking-widest text-gold flex items-center gap-2 hover:gap-3 transition-all">
            View All History <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 border-b border-black/5">
                <th className="px-8 py-6">Order ID</th>
                <th className="px-8 py-6">Bird Name</th>
                <th className="px-8 py-6">Date</th>
                <th className="px-8 py-6">Amount</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6 font-black text-sm">{order.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg overflow-hidden bg-zinc-100 shrink-0">
                        <Image src={order.birdImage} alt={order.bird} width={40} height={40} className="object-cover" />
                      </div>
                      <span className="font-black text-sm">{order.bird}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-medium text-sm text-zinc-500">{order.date}</td>
                  <td className="px-8 py-6 font-black text-sm">{order.price}</td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      order.status === "In Transit" 
                        ? "bg-gold text-black" 
                        : order.status === "Delivered" 
                        ? "bg-zinc-900 text-white" 
                        : "bg-zinc-100 text-zinc-400"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-zinc-400 hover:text-primary transition-colors">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Curated Additions */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black tracking-tight">Curated Additions for You</h2>
          <button className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-gold transition-colors">Based on your history</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {suggestions.map((item, i) => (
            <div key={i} className="premium-card p-6 flex flex-col md:flex-row items-center gap-8 group">
              <div className="relative h-48 w-full md:w-48 overflow-hidden rounded-2xl shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="gold-badge text-[8px]">{item.category}</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                  <h3 className="text-xl font-black tracking-tight">{item.name}</h3>
                  <p className="mt-4 text-zinc-500 font-medium text-sm leading-relaxed">
                    Exclusive champion breed with verified pedigree and contest history.
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-2xl font-black text-primary tracking-tighter">{item.price}</span>
                  <button className="text-primary hover:text-gold transition-colors">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
