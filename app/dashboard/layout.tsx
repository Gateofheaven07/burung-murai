"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Bird, 
  ShoppingBag, 
  BarChart3, 
  Users, 
  Settings, 
  Layers,
  Bell,
  LogOut,
  Plus,
  ShieldCheck,
  FileText,
  CreditCard
} from "lucide-react";
import Navbar from "@/components/Navbar";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/inventory", label: "Inventory", icon: Bird },
  { href: "/dashboard/inventory/categories", label: "Categories", icon: Layers },
  { href: "/dashboard/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/dashboard/orders/invoice", label: "Invoices", icon: FileText },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/reports/sales", label: "Reports", icon: FileText },
  { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/orders/verification", label: "Verification", icon: ShieldCheck },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0A0A0A] text-white hidden lg:flex flex-col shrink-0">
          <div className="p-8">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-10">Breeder Portal</h2>
            
            <nav className="space-y-2">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                
                return (
                  <Link 
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${
                      isActive 
                        ? "bg-gold text-black shadow-[0_10px_20px_rgba(212,175,55,0.2)]" 
                        : "text-zinc-500 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? "text-black" : "group-hover:text-gold"}`} />
                    <span className="text-xs font-black uppercase tracking-widest">{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-8 border-t border-white/5 space-y-6">
            <button className="w-full btn-gold py-4 flex items-center justify-center gap-3 text-[10px]">
              <Plus className="h-4 w-4" />
              List New Bird
            </button>
            
            <button className="flex items-center gap-4 px-4 py-2 text-zinc-500 hover:text-red-500 transition-colors w-full group">
              <LogOut className="h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
              <span className="text-xs font-black uppercase tracking-widest">Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
