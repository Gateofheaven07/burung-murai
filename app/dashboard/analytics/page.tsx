"use client";

import React from "react";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Bird,
  MoreVertical,
  ChevronDown
} from "lucide-react";

const metrics = [
  {
    label: "Total Revenue",
    value: "$2,450,000",
    trend: "+12.5%",
    trendUp: true,
    icon: DollarSign,
  },
  {
    label: "Total Sales",
    value: "1,248",
    trend: "+8.2%",
    trendUp: true,
    icon: ShoppingBag,
  },
  {
    label: "Active Breeders",
    value: "456",
    trend: "+2.1%",
    trendUp: true,
    icon: Users,
  },
  {
    label: "Avg. Bird Value",
    value: "$1,960",
    trend: "Steady",
    trendUp: null,
    icon: Bird,
  },
];

const transactions = [
  { id: "#TRX-8901", customer: "Arthur Pendragon", bird: "Crimson Shroud Murai", amount: "$4,850", status: "SHIPPED" },
  { id: "#TRX-8902", customer: "Eleanor Vance", bird: "Sapphire Tail Champion", amount: "$3,200", status: "PAID" },
  { id: "#TRX-8899", customer: "Marcus Sterling", bird: "Golden Throat Juvenile", amount: "$1,850", status: "PROCESSING" },
  { id: "#TRX-8898", customer: "Sophie Laurent", bird: "Obsidien Wing Breeder", amount: "$3,100", status: "SHIPPED" },
];

const revenueData = [
  { month: "Jan", value: 45 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 61 },
  { month: "May", value: 78, highlight: true },
  { month: "Jun", value: 65 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <nav className="flex mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <li>Super Admin</li>
              <li className="flex items-center space-x-2">
                <span className="h-1 w-1 rounded-full bg-zinc-300" />
                <span className="text-zinc-600">Analytics</span>
              </li>
            </ol>
          </nav>
          <h1 className="text-4xl font-black text-black mb-2">Performance Overview</h1>
          <p className="text-zinc-500 font-medium">Comprehensive metrics for the Murai Elite marketplace.</p>
        </div>
        
        <button className="btn-gold flex items-center justify-center gap-3 px-8 py-4 text-[10px] uppercase tracking-widest">
          <Users className="h-4 w-4" />
          Manage Users
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="premium-card p-8 group">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-zinc-50 group-hover:bg-gold/10 transition-colors">
                  <Icon className="h-6 w-6 text-black group-hover:text-gold transition-colors" />
                </div>
                {metric.trendUp !== null && (
                  <div className={`flex items-center gap-1 text-[10px] font-black ${metric.trendUp ? "text-emerald-500" : "text-rose-500"}`}>
                    {metric.trend}
                    {metric.trendUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  </div>
                )}
                {metric.trendUp === null && (
                  <div className="text-[10px] font-black text-zinc-400">
                    {metric.trend}
                  </div>
                )}
              </div>
              <p className="premium-label">{metric.label}</p>
              <p className="text-3xl font-black text-black">{metric.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Trends Chart */}
        <div className="lg:col-span-2 premium-card p-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-lg font-black text-black mb-1 uppercase tracking-tight">Revenue Trends</h3>
              <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest">Year to date performance</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 rounded-lg text-[10px] font-black cursor-pointer hover:bg-zinc-100 transition-colors">
                2024 <ChevronDown className="h-3 w-3" />
              </div>
              <button className="p-2 hover:bg-zinc-50 rounded-lg transition-colors text-zinc-400">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="h-64 flex items-end justify-between gap-4 px-2">
            {revenueData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center group">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-500 relative ${
                    data.highlight ? "bg-gold shadow-[0_-10px_30px_rgba(212,175,55,0.3)]" : "bg-zinc-100 group-hover:bg-zinc-200"
                  }`}
                  style={{ height: `${data.value}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ${data.value}k
                  </div>
                </div>
                <p className={`mt-4 text-[10px] font-black uppercase tracking-widest ${data.highlight ? "text-gold" : "text-zinc-400"}`}>
                  {data.month}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Breeders / Distribution (Simplified) */}
        <div className="premium-card p-8">
          <h3 className="text-lg font-black text-black mb-6 uppercase tracking-tight">Category Distribution</h3>
          <div className="space-y-6">
            {[
              { label: "Champion Grade", percentage: 45, color: "bg-gold" },
              { label: "High Performance", percentage: 30, color: "bg-zinc-800" },
              { label: "Breedable", percentage: 15, color: "bg-zinc-400" },
              { label: "Others", percentage: 10, color: "bg-zinc-200" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{item.label}</span>
                  <span className="text-[10px] font-black text-black">{item.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-50 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} transition-all duration-1000`} 
                    style={{ width: `${item.percentage}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 rounded-2xl bg-zinc-950 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-2">Market Insight</p>
              <h4 className="text-sm font-black mb-4 leading-relaxed">Demand for 'Saphire Tail' breeds increased by 40% this week.</h4>
              <button className="text-[10px] font-black uppercase tracking-widest text-gold hover:translate-x-2 transition-transform inline-flex items-center gap-2">
                Read Full Report <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-gold/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="premium-card overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-black mb-1 uppercase tracking-tight">Recent Transactions</h3>
            <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest">Latest market activities</p>
          </div>
          <button className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors">
            View All Transactions
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Transaction ID</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Customer</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Bird Specimen</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Amount</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {transactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6 text-xs font-black text-zinc-900">{trx.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-zinc-100 flex items-center justify-center text-[10px] font-black">
                        {trx.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs font-bold text-zinc-900">{trx.customer}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs font-medium text-zinc-500 italic">{trx.bird}</td>
                  <td className="px-8 py-6 text-xs font-black text-zinc-900 text-right">{trx.amount}</td>
                  <td className="px-8 py-6 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      trx.status === "SHIPPED" ? "bg-emerald-50 text-emerald-600" :
                      trx.status === "PAID" ? "bg-blue-50 text-blue-600" :
                      "bg-amber-50 text-amber-600"
                    }`}>
                      {trx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
