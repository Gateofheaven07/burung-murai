"use client";

import React, { useState } from "react";
import { 
  Search, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  ExternalLink,
  Eye,
  Clock,
  ChevronRight,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";
import Image from "next/image";

const verificationQueue = [
  { 
    id: "#ORD-9924-MB", 
    customer: "Hasan Basri", 
    email: "hasan.elite@example.com",
    bird: "Grand Champion Sultan",
    amount: "$12,500.00", 
    date: "Oct 24, 2024 14:30 EST",
    proofThumb: "/images/proofs/receipt-1.jpg" 
  },
  { 
    id: "#ORD-9925-MB", 
    customer: "Siti Aminah", 
    email: "siti.breeder@example.com",
    bird: "Saphire Tail Junior",
    amount: "$8,200.00", 
    date: "Oct 24, 2024 15:15 EST",
    proofThumb: "/images/proofs/receipt-2.jpg" 
  },
  { 
    id: "#ORD-9921-MB", 
    customer: "Budi Santoso", 
    email: "budi.s@example.com",
    bird: "Midnight Thunder",
    amount: "$45,000.00", 
    date: "Oct 23, 2024 09:45 EST",
    proofThumb: "/images/proofs/receipt-3.jpg" 
  },
];

export default function OrderVerificationPage() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black">Order Verification</h1>
          <p className="text-zinc-500 font-medium mt-2">Review and approve pending payments to finalize elite sales.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-100 rounded-xl">
            <Clock className="h-4 w-4 text-amber-600" />
            <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest">3 Pending Verifications</span>
          </div>
        </div>
      </div>

      {/* Verification Table */}
      <div className="premium-card overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
          <h3 className="text-lg font-black text-black uppercase tracking-tight">Verification Queue</h3>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="bg-zinc-50 border border-zinc-100 rounded-xl py-3 pl-12 pr-6 text-xs font-medium w-full lg:w-64 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Order ID</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">User / Breeder</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Amount (USD)</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Date Submitted</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Proof</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {verificationQueue.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6 text-xs font-black text-zinc-900">{order.id}</td>
                  <td className="px-8 py-6">
                    <div>
                      <p className="text-xs font-bold text-zinc-900">{order.customer}</p>
                      <p className="text-[10px] text-zinc-400 font-medium">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs font-black text-black">{order.amount}</td>
                  <td className="px-8 py-6 text-[10px] font-bold text-zinc-500">{order.date}</td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex justify-center">
                      <div className="h-10 w-10 bg-zinc-100 rounded-lg overflow-hidden border border-zinc-200 cursor-pointer hover:border-gold transition-colors group/proof relative">
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/proof:opacity-100 transition-opacity flex items-center justify-center">
                          <Eye className="h-4 w-4 text-white" />
                        </div>
                        {/* Placeholder for proof image */}
                        <div className="h-full w-full flex items-center justify-center bg-zinc-200">
                          <FileText className="h-4 w-4 text-zinc-400" />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="px-6 py-2 border border-zinc-200 rounded-lg text-[10px] font-black uppercase tracking-widest text-zinc-600 hover:border-gold hover:text-black transition-all"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verification Modal/Detail View */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 lg:p-12 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[32px] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            {/* Left: Proof Preview */}
            <div className="flex-1 bg-zinc-100 p-8 flex flex-col justify-center items-center relative group">
              <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur rounded-full text-[8px] font-black uppercase tracking-widest">
                <AlertTriangle className="h-3 w-3 text-amber-500" />
                Manual Inspection Required
              </div>
              <div className="w-full max-w-sm aspect-[3/4] bg-white shadow-xl rounded-xl flex items-center justify-center p-8 border border-zinc-200">
                <div className="text-center">
                  <FileText className="h-16 w-16 text-zinc-200 mx-auto mb-4" />
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Payment Proof Document</p>
                  <p className="text-[10px] text-zinc-300 mt-1">{selectedOrder.id}_proof.pdf</p>
                </div>
              </div>
              <button className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors">
                <ExternalLink className="h-4 w-4" /> Open in New Tab
              </button>
            </div>

            {/* Right: Order Details & Actions */}
            <div className="w-full lg:w-[400px] p-10 flex flex-col justify-between border-l border-zinc-50 bg-white">
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-1">Verification Details</p>
                    <h2 className="text-2xl font-black text-black">{selectedOrder.id}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-zinc-50 rounded-full transition-colors"
                  >
                    <XCircle className="h-6 w-6 text-zinc-300" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block mb-2">Customer Profile</label>
                    <div className="flex items-center gap-3 p-4 bg-zinc-50 rounded-2xl">
                      <div className="h-10 w-10 rounded-full bg-zinc-200 flex items-center justify-center font-black text-xs">
                        {selectedOrder.customer.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-zinc-900">{selectedOrder.customer}</p>
                        <p className="text-[10px] text-zinc-400 font-medium">Verified Breeder</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block mb-2">Specimen & Amount</label>
                    <div className="p-4 border border-zinc-100 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-zinc-500">Bird</span>
                        <span className="text-xs font-black text-black">{selectedOrder.bird}</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-zinc-50 pt-4">
                        <span className="text-xs font-medium text-zinc-500">Total Amount</span>
                        <span className="text-xl font-black text-gold">{selectedOrder.amount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mt-10">
                <button className="w-full btn-gold py-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all">
                  <ShieldCheck className="h-4 w-4" />
                  Verify Payment
                </button>
                <button className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-rose-500 transition-colors">
                  Reject Transaction
                </button>
                <div className="pt-4 border-t border-zinc-50">
                  <button className="w-full py-3 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest text-zinc-300 hover:text-black transition-colors">
                    <FileText className="h-3 w-3" /> View Official Invoice
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
