"use client";

import React, { useState } from "react";
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  XCircle, 
  Clock,
  ChevronRight,
  Search,
  Filter,
  Link as LinkIcon
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = ["All", "Waiting for Payment", "Processing", "Shipped", "Completed", "Cancelled"];

const orders = [
  { 
    id: "#MB-2024-001", 
    date: "Oct 24, 2024", 
    birdName: "Sultan Jr.", 
    grade: "Grand Champion", 
    price: "Rp 15.000.000", 
    status: "Shipped",
    image: "/images/birds/bird-1.png"
  },
  { 
    id: "#MB-2024-005", 
    date: "Oct 25, 2024", 
    birdName: "Mega Mendung", 
    grade: "Super Premium", 
    price: "Rp 4.500.000", 
    status: "Waiting for Payment",
    image: "/images/birds/bird-4.png"
  },
  { 
    id: "#MB-2024-002", 
    date: "Oct 22, 2024", 
    birdName: "Raja Medan", 
    grade: "Grade A", 
    price: "Rp 8.500.000", 
    status: "Processing",
    image: "/images/birds/bird-2.png"
  },
  { 
    id: "#MB-2024-003", 
    date: "Oct 15, 2024", 
    birdName: "Saphire Tail", 
    grade: "Premium", 
    price: "Rp 12.000.000", 
    status: "Completed",
    image: "/images/birds/bird-3.png"
  },
  { 
    id: "#MB-2023-998", 
    date: "Sep 28, 2024", 
    birdName: "Golden Wing", 
    grade: "Champion Line", 
    price: "Rp 5.500.000", 
    status: "Cancelled",
    image: "/images/birds/bird-5.png"
  },
];

export default function MyOrdersPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredOrders = activeTab === "All" 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "Shipped": return "bg-blue-500 text-white";
      case "Processing": return "bg-orange-500 text-white";
      case "Waiting for Payment": return "bg-gold text-black shadow-[0_5px_15px_rgba(212,175,55,0.3)]";
      case "Completed": return "bg-emerald-500 text-white";
      case "Cancelled": return "bg-zinc-400 text-white";
      default: return "bg-zinc-100 text-zinc-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Shipped": return <Truck className="h-3 w-3" />;
      case "Processing": return <Clock className="h-3 w-3" />;
      case "Completed": return <CheckCircle2 className="h-3 w-3" />;
      case "Cancelled": return <XCircle className="h-3 w-3" />;
      default: return <Package className="h-3 w-3" />;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black">My Orders</h1>
          <p className="text-zinc-500 font-medium mt-2">Track and manage your premium Murai Batu purchases.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Search by ID or Name..." 
              className="bg-white border border-zinc-100 rounded-xl py-3 pl-12 pr-6 text-xs font-medium w-full lg:w-64 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
            />
          </div>
          <button className="p-3 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors">
            <Filter className="h-4 w-4 text-zinc-600" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap ${
              activeTab === cat 
                ? "bg-black text-white shadow-xl shadow-black/10 scale-105" 
                : "bg-white text-zinc-400 hover:text-black border border-zinc-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div key={order.id} className="premium-card overflow-hidden group">
              <div className="p-8">
                {/* Card Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-gold uppercase tracking-[0.2em]">{order.id}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300" />
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">{order.date}</span>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusStyles(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="relative h-32 w-32 rounded-2xl overflow-hidden bg-zinc-50 shrink-0 shadow-inner">
                    <Image 
                      src={order.image} 
                      alt={order.birdName} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-black text-black mb-1">{order.birdName}</h3>
                    <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-4">{order.grade}</p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                      <div className="px-4 py-2 bg-zinc-50 rounded-lg">
                        <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter mb-1">Total Price</p>
                        <p className="text-lg font-black text-black">{order.price}</p>
                      </div>
                      <div className="px-4 py-2 bg-zinc-50 rounded-lg">
                        <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter mb-1">Payment</p>
                        <p className="text-lg font-black text-black tracking-tighter">Bank Transfer</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 w-full md:w-auto">
                    {order.status === "Waiting for Payment" ? (
                      <Link href={`/dashboard/orders/${order.id.replace('#', '')}/payment`}>
                        <button className="btn-gold py-4 px-8 text-[10px] uppercase tracking-widest min-w-[160px] shadow-lg shadow-gold/20 active:scale-95 transition-all w-full">
                          Pay Now
                        </button>
                      </Link>
                    ) : (
                      <button className="btn-gold py-4 px-8 text-[10px] uppercase tracking-widest min-w-[160px] shadow-lg shadow-gold/10 active:scale-95 transition-all">
                        View Detail
                      </button>
                    )}
                    <button className="py-4 px-8 border-2 border-gold text-gold text-[10px] font-black uppercase tracking-widest rounded-[var(--radius-default)] hover:bg-gold hover:text-black transition-all active:scale-95">
                      Track Order
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Card Footer - Timeline Snippet */}
              <div className="bg-zinc-50/50 px-8 py-4 flex items-center justify-between border-t border-zinc-100">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gold animate-pulse" />
                  <p className="text-[10px] font-bold text-zinc-500 italic">
                    {order.status === "Shipped" ? "Package is on its way to your destination" : 
                     order.status === "Processing" ? "Breeder is preparing the bird for transport" :
                     order.status === "Completed" ? "Order successfully delivered and verified" :
                     "Order has been cancelled"}
                  </p>
                </div>
                <button className="text-[10px] font-black text-zinc-400 hover:text-black transition-colors flex items-center gap-1">
                  ORDER LOGS <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center premium-card">
            <Package className="h-12 w-12 text-zinc-200 mx-auto mb-4" />
            <p className="text-zinc-500 font-medium">No orders found in this category.</p>
          </div>
        )}
      </div>

      {/* Need Help Section */}
      <div className="p-8 rounded-[32px] bg-black text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-xl font-black mb-2">Need help with your order?</h3>
          <p className="text-zinc-400 text-sm font-medium">Our premium support team is available 24/7 for transportation inquiries.</p>
        </div>
        <button className="relative z-10 bg-white text-black px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gold transition-colors">
          Contact Support
        </button>
        <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-gold/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
      </div>
    </div>
  );
}
