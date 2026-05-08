"use client";

import React from "react";
import { 
  Download, 
  FileSpreadsheet, 
  Calendar, 
  TrendingUp, 
  ChevronDown,
  ArrowUpRight,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Percent,
  Bird
} from "lucide-react";

const kpis = [
  { label: "Total Revenue", value: "Rp 4.250M", trend: "+12.5%", trendUp: true, icon: DollarSign },
  { label: "Total Transaksi", value: "342", trend: "+8.2%", trendUp: true, icon: ShoppingCart },
  { label: "Commission", value: "Rp 1.205M", trend: "+15.0%", trendUp: true, icon: Percent },
  { label: "Stok Terjual", value: "415 Ekor", trend: "+5.4%", trendUp: true, icon: Bird },
];

const breakdownData = [
  { month: "Oktober 2024", sales: "Rp 4.250.000.000", tx: 342, expenses: "Rp 1.250.000.000", net: "Rp 3.000.000.000", growth: "+12%" },
  { month: "September 2024", sales: "Rp 3.820.000.000", tx: 310, expenses: "Rp 1.120.000.000", net: "Rp 2.700.000.000", growth: "+8%" },
  { month: "Agustus 2024", sales: "Rp 3.100.000.000", tx: 265, expenses: "Rp 910.000.000", net: "Rp 2.190.000.000", growth: "+15%" },
];

export default function MonthlySalesReportPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <h1 className="text-4xl font-black text-black tracking-tight">Laporan Bulanan</h1>
          <p className="text-zinc-500 font-medium mt-2">Ikhtisar performa marketplace dan analisis transaksi bulan ini.</p>
          
          <div className="mt-6 flex items-center gap-3">
            <button className="flex items-center gap-3 px-5 py-2.5 bg-white border border-zinc-100 rounded-xl shadow-sm hover:shadow-md transition-all text-xs font-black uppercase tracking-widest text-black">
              <Calendar className="h-4 w-4 text-gold" />
              Oktober 2024
              <ChevronDown className="h-4 w-4 text-zinc-300" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-3 px-6 py-4 border-2 border-zinc-900 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-900 hover:bg-zinc-900 hover:text-white transition-all">
            <FileSpreadsheet className="h-4 w-4" />
            Export to CSV
          </button>
          <button className="flex items-center gap-3 px-8 py-4 bg-zinc-900 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-black/10 hover:bg-black transition-all">
            <Download className="h-4 w-4 text-gold" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="premium-card p-8 group relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="p-3 bg-zinc-50 rounded-2xl group-hover:bg-gold/10 transition-colors">
                    <Icon className="h-6 w-6 text-black group-hover:text-gold transition-colors" />
                  </div>
                  <div className={`flex items-center gap-1 text-[10px] font-black ${kpi.trendUp ? "text-emerald-500" : "text-rose-500"}`}>
                    <TrendingUp className="h-3 w-3" />
                    {kpi.trend}
                  </div>
                </div>
                <p className="premium-label mb-1">{kpi.label}</p>
                <p className="text-3xl font-black text-black tracking-tight">{kpi.value}</p>
              </div>
              <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-zinc-50/50 rounded-full blur-2xl group-hover:bg-gold/5 transition-colors duration-700" />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Line Chart Placeholder */}
        <div className="lg:col-span-2 premium-card p-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-lg font-black text-black uppercase tracking-tight">Revenue vs Expenses</h3>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Perbandingan Tahunan (12 Bulan)</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gold" />
                <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-zinc-300" />
                <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Expenses</span>
              </div>
            </div>
          </div>

          <div className="h-72 w-full relative">
            {/* Visual representation of a line chart using SVG */}
            <svg viewBox="0 0 800 200" className="w-full h-full overflow-visible">
              {/* Grid Lines */}
              {[0, 50, 100, 150, 200].map((y) => (
                <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#f5f5f5" strokeWidth="1" />
              ))}
              
              {/* Expense Line (Grey) */}
              <path 
                d="M 0 150 Q 100 140 200 160 T 400 145 T 600 155 T 800 140" 
                fill="none" stroke="#e4e4e7" strokeWidth="3" strokeLinecap="round" 
              />
              
              {/* Revenue Line (Gold) */}
              <path 
                d="M 0 120 Q 100 90 200 110 T 400 70 T 600 50 T 800 30" 
                fill="none" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round"
                className="drop-shadow-[0_4px_10px_rgba(212,175,55,0.3)]"
              />
              
              {/* Data Points */}
              <circle cx="400" cy="70" r="5" fill="#D4AF37" />
              <circle cx="600" cy="50" r="5" fill="#D4AF37" />
              <circle cx="800" cy="30" r="5" fill="#D4AF37" />
            </svg>
            
            <div className="flex justify-between mt-6 px-2">
              {['Jan', 'Mar', 'Mei', 'Jul', 'Sep', 'Nov'].map((m) => (
                <span key={m} className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Donut Chart Placeholder */}
        <div className="premium-card p-8 flex flex-col items-center">
          <div className="w-full text-left mb-10">
            <h3 className="text-lg font-black text-black uppercase tracking-tight">Distribusi Kategori</h3>
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Market Share Grade</p>
          </div>

          <div className="relative h-56 w-56 flex items-center justify-center mb-8">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f5f5f5" strokeWidth="12" />
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#D4AF37" strokeWidth="12" strokeDasharray="125 251" />
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#27272a" strokeWidth="12" strokeDasharray="70 251" strokeDashoffset="-125" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-black">415</span>
              <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Total Terjual</span>
            </div>
          </div>

          <div className="w-full space-y-4">
            {[
              { label: "Champion", value: "55%", color: "bg-gold" },
              { label: "Premium", value: "30%", color: "bg-zinc-900" },
              { label: "Standard", value: "15%", color: "bg-zinc-200" },
            ].map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${cat.color}`} />
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{cat.label}</span>
                </div>
                <span className="text-[10px] font-black text-black tracking-widest">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Breakdown Table */}
      <div className="premium-card overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-black uppercase tracking-tight">Rincian Bulanan (Q4 2024)</h3>
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Data historis performa marketplace</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400">
            Total Q4 (YTD): <span className="text-black ml-2">Rp 11.170M</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Bulan</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Total Penjualan</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Transaksi</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Pengeluaran</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Pendapatan Bersih</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {breakdownData.map((row, i) => (
                <tr key={i} className="hover:bg-zinc-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-black rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-4 w-4 text-gold" />
                      </div>
                      <span className="text-xs font-black text-zinc-900">{row.month}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-zinc-900">{row.sales}</span>
                      <span className="text-[9px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">{row.growth}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center text-xs font-black text-zinc-900">
                    {row.tx}
                  </td>
                  <td className="px-8 py-6 text-right text-xs font-bold text-rose-500">
                    -{row.expenses}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                      {row.net}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-zinc-950 text-white">
                <td className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Total Summary</td>
                <td className="px-8 py-6 text-xs font-black text-gold">Rp 11.170.000.000</td>
                <td className="px-8 py-6 text-center text-xs font-black text-white">917</td>
                <td className="px-8 py-6 text-right text-xs font-bold text-rose-400">-Rp 3.280M</td>
                <td className="px-8 py-6 text-right">
                  <span className="text-xs font-black text-white bg-white/10 px-4 py-2 rounded-xl">
                    Rp 7.890.000.000
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
