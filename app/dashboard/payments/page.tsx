"use client";

import React, { useState } from "react";
import { 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  CreditCard, 
  Building2, 
  ArrowUpRight,
  Eye,
  Wallet,
  ArrowRightLeft,
  Banknote,
  MoreVertical,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import Image from "next/image";

const paymentStats = [
  { label: "Total Pendapatan Hari Ini", value: "Rp 420.000.000", trend: "+15.2%", trendUp: true, icon: Banknote, color: "text-emerald-500" },
  { label: "Transaksi Berhasil", value: "1,150", trend: "+5.4%", trendUp: true, icon: CheckCircle2, color: "text-gold" },
  { label: "Menunggu Verifikasi", value: "12", trend: "-2", trendUp: false, icon: Clock, color: "text-amber-500" },
];

const transactions = [
  { 
    id: "#ORD-9924", 
    method: "Bank Transfer", 
    amount: "Rp 125.000.000", 
    status: "Pending", 
    txnId: "TXN-8827361",
    date: "10 Okt 2024, 14:30",
    customer: "Hasan Basri"
  },
  { 
    id: "#ORD-9922", 
    method: "Virtual Account", 
    amount: "Rp 15.000.000", 
    status: "Success", 
    txnId: "TXN-8827355",
    date: "10 Okt 2024, 13:15",
    customer: "Siti Aminah"
  },
  { 
    id: "#ORD-9918", 
    method: "Credit Card", 
    amount: "Rp 45.000.000", 
    status: "Success", 
    txnId: "TXN-8827342",
    date: "10 Okt 2024, 11:45",
    customer: "Budi Santoso"
  },
  { 
    id: "#ORD-9915", 
    method: "Bank Transfer", 
    amount: "Rp 8.500.000", 
    status: "Failed", 
    txnId: "TXN-8827330",
    date: "09 Okt 2024, 16:20",
    customer: "Andi Wijaya"
  },
];

const withdrawalRequests = [
  { breeder: "Setyawan Bird Farm", amount: "Rp 85.000.000", bank: "BCA", account: "8820****11", date: "10 Okt 2024" },
  { breeder: "Champion Murai", amount: "Rp 12.000.000", bank: "Mandiri", account: "1210****55", date: "09 Okt 2024" },
];

export default function PaymentManagementPage() {
  const [selectedTxn, setSelectedTxn] = useState<any>(null);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black tracking-tight">Kelola Pembayaran</h1>
          <p className="text-zinc-500 font-medium mt-2">Pantau arus kas, verifikasi transaksi, dan kelola penarikan dana breeder.</p>
        </div>
        
        <button className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:bg-zinc-800 transition-all">
          <Download className="h-4 w-4 text-gold" />
          Download Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paymentStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="premium-card p-8 group relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="p-3 bg-zinc-50 rounded-2xl group-hover:bg-gold/10 transition-colors">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center gap-1 text-[10px] font-black ${stat.trendUp ? "text-emerald-500" : "text-rose-500"}`}>
                    {stat.trend}
                  </div>
                </div>
                <p className="premium-label mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-black tracking-tight">{stat.value}</p>
              </div>
              <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-zinc-50/50 rounded-full blur-2xl transition-colors duration-700" />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-black tracking-tight uppercase">Riwayat Transaksi</h2>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
                <input 
                  type="text" 
                  placeholder="Cari ID Order..." 
                  className="bg-white border border-zinc-100 rounded-xl py-2.5 pl-12 pr-6 text-xs font-medium w-48 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
                />
              </div>
              <button className="p-2.5 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors">
                <Filter className="h-4 w-4 text-zinc-600" />
              </button>
            </div>
          </div>

          <div className="premium-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50/50">
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Order ID</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Metode</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400">Jumlah</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Status</th>
                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">ID Transaksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {transactions.map((txn) => (
                    <tr 
                      key={txn.id} 
                      className="hover:bg-zinc-50/50 transition-colors group cursor-pointer"
                      onClick={() => txn.status === "Pending" && setSelectedTxn(txn)}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-zinc-900">{txn.id}</span>
                          {txn.status === "Pending" && <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          {txn.method === "Bank Transfer" ? <ArrowRightLeft className="h-3 w-3 text-zinc-400" /> : 
                           txn.method === "Credit Card" ? <CreditCard className="h-3 w-3 text-zinc-400" /> : 
                           <Building2 className="h-3 w-3 text-zinc-400" />}
                          <span className="text-[10px] font-bold text-zinc-500">{txn.method}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs font-black text-black">
                        {txn.amount}
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          txn.status === "Success" ? "bg-emerald-50 text-emerald-600" :
                          txn.status === "Pending" ? "bg-amber-50 text-amber-600" :
                          "bg-rose-50 text-rose-600"
                        }`}>
                          {txn.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right text-[10px] font-bold text-zinc-400 font-mono">
                        {txn.txnId}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Withdrawal Requests */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-black tracking-tight uppercase">Permintaan Penarikan</h2>
          <div className="space-y-4">
            {withdrawalRequests.map((req, i) => (
              <div key={i} className="premium-card p-6 space-y-6 relative overflow-hidden group">
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <h3 className="text-sm font-black text-black">{req.breeder}</h3>
                    <p className="text-[10px] font-bold text-zinc-400 mt-1">{req.date}</p>
                  </div>
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <Wallet className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>
                
                <div className="p-4 bg-zinc-50 rounded-xl relative z-10">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Jumlah Penarikan</span>
                    <span className="text-xs font-black text-black">{req.amount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Bank {req.bank}</span>
                    <span className="text-[10px] font-bold text-zinc-500">{req.account}</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-zinc-800 transition-all relative z-10 active:scale-95">
                  Execute Transfer
                </button>
                
                <div className="absolute -right-4 -bottom-4 h-20 w-20 bg-emerald-50/50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
          
          <div className="p-6 bg-zinc-950 rounded-3xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gold mb-2">Total Settlement</h4>
              <p className="text-2xl font-black tracking-tighter">Rp 97.000.000</p>
              <p className="text-[10px] text-zinc-400 mt-4 leading-relaxed font-medium">
                Dana yang siap disalurkan ke breeder untuk periode transaksi minggu ini.
              </p>
            </div>
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <ArrowUpRight className="h-12 w-12 text-gold" />
            </div>
          </div>
        </div>
      </div>

      {/* Proof Verification Modal */}
      {selectedTxn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[40px] w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            {/* Left: Receipt Image */}
            <div className="flex-1 bg-zinc-100 p-12 flex flex-col justify-center items-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-50 to-zinc-200 opacity-50" />
              <div className="relative z-10 w-full max-w-[280px] aspect-[9/16] bg-white rounded-3xl shadow-2xl p-6 border border-zinc-200 flex flex-col">
                <div className="flex justify-between items-center mb-8">
                  <div className="h-8 w-8 bg-zinc-950 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="h-4 w-4 text-gold" />
                  </div>
                  <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Secure Transfer</span>
                </div>
                <div className="flex-1 flex flex-col justify-center text-center">
                  <Building2 className="h-12 w-12 text-zinc-200 mx-auto mb-4" />
                  <p className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Bank Transfer Receipt</p>
                  <p className="text-xl font-black text-black mt-2">{selectedTxn.amount}</p>
                </div>
                <div className="mt-auto border-t border-dashed border-zinc-200 pt-6 text-[8px] font-bold text-zinc-400 uppercase tracking-widest space-y-1">
                  <p>Ref: {selectedTxn.txnId}</p>
                  <p>Date: {selectedTxn.date}</p>
                </div>
              </div>
              <button className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors relative z-10">
                <ExternalLink className="h-4 w-4" /> View Full Resolution
              </button>
            </div>

            {/* Right: Actions */}
            <div className="w-full md:w-[400px] p-12 flex flex-col justify-between">
              <div className="space-y-10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-1">Verifikasi Pembayaran</p>
                    <h2 className="text-3xl font-black text-black tracking-tight">{selectedTxn.id}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedTxn(null)}
                    className="p-2 hover:bg-zinc-50 rounded-full transition-colors"
                  >
                    <XCircle className="h-6 w-6 text-zinc-300" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block mb-3">Detail Pengirim</label>
                    <div className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                      <p className="text-sm font-black text-black">{selectedTxn.customer}</p>
                      <p className="text-[10px] font-bold text-zinc-400 mt-1">Bank Mandiri • A/N Hasan Basri</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-black text-zinc-400 uppercase tracking-widest block mb-3">Metadata Transaksi</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-zinc-50 rounded-2xl">
                        <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter mb-1">Time</p>
                        <p className="text-[10px] font-black text-black">14:30:22</p>
                      </div>
                      <div className="p-4 bg-zinc-50 rounded-2xl">
                        <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter mb-1">Gateway</p>
                        <p className="text-[10px] font-black text-black">Manual TF</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-5 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95">
                  APPROVE PAYMENT
                </button>
                <button className="w-full py-5 border-2 border-rose-500 text-rose-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all active:scale-95">
                  REJECT PAYMENT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
