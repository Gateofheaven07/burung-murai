"use client";

import React, { useState } from "react";
import { 
  Search, 
  Printer, 
  Download, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText,
  User,
  MapPin,
  Calendar,
  CreditCard,
  Bird
} from "lucide-react";

interface Invoice {
  id: string;
  buyer: string;
  date: string;
  amount: string;
  status: "PAID" | "UNPAID" | "REFUNDED";
  address: string;
  items: {
    name: string;
    description: string;
    price: string;
  }[];
  shippingFee: string;
  subtotal: string;
  total: string;
}

const invoices: Invoice[] = [
  {
    id: "INV-2024-088",
    buyer: "Alexander Wright",
    date: "Aug 24, 2024",
    amount: "Rp 15.000.000",
    status: "PAID",
    address: "742 Evergreen Terrace, Springfield, OR 97403",
    items: [
      {
        name: "Crimson Resonance (Medan Premium)",
        description: "Pedigree Champion Line - 18 months",
        price: "Rp 14.500.000"
      }
    ],
    shippingFee: "Rp 500.000",
    subtotal: "Rp 14.500.000",
    total: "Rp 15.000.000"
  },
  {
    id: "INV-2024-089",
    buyer: "Sarah Jenkins",
    date: "Aug 22, 2024",
    amount: "Rp 8.500.000",
    status: "UNPAID",
    address: "123 Maple Avenue, Portland, OR 97205",
    items: [
      {
        name: "Emerald Songster",
        description: "Grade A - 12 months",
        price: "Rp 8.200.000"
      }
    ],
    shippingFee: "Rp 300.000",
    subtotal: "Rp 8.200.000",
    total: "Rp 8.500.000"
  },
  {
    id: "INV-2024-090",
    buyer: "Michael Chen",
    date: "Aug 20, 2024",
    amount: "Rp 12.000.000",
    status: "PAID",
    address: "888 Dragon Way, San Francisco, CA 94108",
    items: [
      {
        name: "Sapphire Tail",
        description: "Premium Quality - 24 months",
        price: "Rp 11.500.000"
      }
    ],
    shippingFee: "Rp 500.000",
    subtotal: "Rp 11.500.000",
    total: "Rp 12.000.000"
  }
];

export default function InvoicePage() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice>(invoices[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInvoices = invoices.filter(inv => 
    inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.buyer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "PAID": return "bg-emerald-100 text-emerald-700";
      case "UNPAID": return "bg-orange-100 text-orange-700";
      case "REFUNDED": return "bg-zinc-100 text-zinc-700";
      default: return "bg-zinc-100 text-zinc-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PAID": return <CheckCircle2 className="h-3 w-3" />;
      case "UNPAID": return <Clock className="h-3 w-3" />;
      case "REFUNDED": return <AlertCircle className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] gap-6 animate-in fade-in duration-700">
      <div className="flex items-center justify-between no-print">
        <div>
          <h1 className="text-3xl font-black text-black">Invoices</h1>
          <p className="text-zinc-500 text-sm font-medium">Manage and generate invoices for your sales.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-zinc-100 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-50 transition-all">
            <Download className="h-4 w-4" />
            Export All
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-lg shadow-black/10"
          >
            <Printer className="h-4 w-4" />
            Print Batch
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Left Side: Invoice List */}
        <div className="w-[380px] flex flex-col premium-card overflow-hidden no-print">
          <div className="p-4 border-b border-zinc-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search Invoice..." 
                className="w-full bg-zinc-50 border-none rounded-lg py-2.5 pl-10 pr-4 text-xs font-medium focus:ring-1 focus:ring-gold transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredInvoices.map((inv) => (
              <div 
                key={inv.id}
                onClick={() => setSelectedInvoice(inv)}
                className={`p-6 cursor-pointer border-b border-zinc-50 transition-all hover:bg-zinc-50/80 ${
                  selectedInvoice.id === inv.id ? "bg-zinc-50 border-r-4 border-gold" : ""
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{inv.id}</span>
                  <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusStyle(inv.status)}`}>
                    {getStatusIcon(inv.status)}
                    {inv.status}
                  </div>
                </div>
                <h3 className="text-sm font-black text-black mb-1">{inv.buyer}</h3>
                <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400">
                  <span>{inv.date}</span>
                  <span className="text-black font-black">{inv.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Invoice Preview */}
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto">
          {/* Controls */}
          <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-zinc-100 no-print">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                <Calendar className="h-4 w-4" />
                Generated on {new Date().toLocaleDateString()}
              </div>
              <div className="h-4 w-[1px] bg-zinc-200" />
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                <CreditCard className="h-4 w-4" />
                Direct Transfer
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2.5 bg-zinc-50 text-zinc-600 rounded-lg hover:bg-zinc-100 transition-all">
                <Download className="h-4 w-4" />
              </button>
              <button 
                onClick={() => window.print()}
                className="p-2.5 bg-zinc-50 text-zinc-600 rounded-lg hover:bg-zinc-100 transition-all"
              >
                <Printer className="h-4 w-4" />
              </button>
              <button className="bg-gold text-black px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-gold/20">
                Send to Buyer
              </button>
            </div>
          </div>

          {/* Paper Canvas */}
          <div className="bg-white shadow-2xl p-16 rounded-sm relative overflow-hidden flex flex-col min-h-[1000px] border border-zinc-100 invoice-canvas">
            {/* Watermark for PAID */}
            {selectedInvoice.status === "PAID" && (
              <div className="absolute top-1/4 right-1/4 border-8 border-emerald-600/20 text-emerald-600/20 font-black text-8xl px-8 py-4 rounded-2xl rotate-[-25deg] pointer-events-none uppercase tracking-widest">
                LUNAS
              </div>
            )}

            {/* Header */}
            <div className="flex justify-between items-start mb-16">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-black p-2 rounded-lg">
                    <Bird className="h-8 w-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-black">Murai Elite</h3>
                    <p className="text-[10px] text-zinc-400 uppercase font-black tracking-[0.3em] mt-1">Championship Pedigree</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase font-black text-zinc-400 tracking-widest mb-1">INVOICE</p>
                <p className="text-3xl font-black text-black">{selectedInvoice.id}</p>
                <p className="text-xs font-bold text-zinc-500 mt-2">{selectedInvoice.date}</p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-16 border-y-2 border-zinc-100 py-10 mb-16">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <User className="h-4 w-4 text-gold" />
                  <p className="text-[10px] uppercase font-black text-zinc-400 tracking-widest">BILLED TO</p>
                </div>
                <p className="text-lg font-black text-black mb-2">{selectedInvoice.buyer}</p>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                  {selectedInvoice.address}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-4 justify-end">
                  <p className="text-[10px] uppercase font-black text-zinc-400 tracking-widest">ISSUED BY</p>
                  <MapPin className="h-4 w-4 text-gold" />
                </div>
                <p className="text-lg font-black text-black mb-2">Murai Elite HQ</p>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                  Breeder District B-4, Medan<br />
                  North Sumatra, Indonesia
                </p>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1">
              <table className="w-full mb-16">
                <thead>
                  <tr className="border-b border-zinc-100 text-left">
                    <th className="pb-6 text-[10px] uppercase font-black text-zinc-400 tracking-widest">DESCRIPTION</th>
                    <th className="pb-6 text-[10px] uppercase font-black text-zinc-400 tracking-widest text-right">PRICE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {selectedInvoice.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-8">
                        <p className="text-lg font-black text-black mb-1">{item.name}</p>
                        <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">{item.description}</p>
                      </td>
                      <td className="py-8 text-right font-black text-black text-lg">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="ml-auto w-80 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="font-bold text-zinc-400 uppercase tracking-widest">SUBTOTAL</span>
                <span className="font-black text-black">{selectedInvoice.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-bold text-zinc-400 uppercase tracking-widest">SHIPPING FEE</span>
                <span className="font-black text-black">{selectedInvoice.shippingFee}</span>
              </div>
              <div className="h-[2px] bg-black my-6" />
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-gold uppercase tracking-[0.3em]">GRAND TOTAL</span>
                <span className="text-3xl font-black text-black">{selectedInvoice.total}</span>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-20 pt-10 border-t border-zinc-50 flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-black uppercase tracking-widest mb-2">Terms & Conditions</p>
                <p className="text-[9px] text-zinc-400 max-w-md font-medium leading-relaxed">
                  Please keep this invoice as a valid proof of purchase. All birds have been verified for health and pedigree standards. Payment is non-refundable once the bird has been shipped.
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.4em] mb-2">Authenticated by</p>
                <p className="text-xl font-serif italic text-black font-black">Murai Elite System</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
