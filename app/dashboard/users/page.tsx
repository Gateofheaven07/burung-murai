"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Trash2, 
  MoreVertical,
  LayoutGrid,
  List,
  AlertTriangle,
  X,
  ShieldCheck,
  ToggleLeft as Toggle,
  UserPlus
} from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Total Pengguna", value: "2,840", icon: UsersIcon, color: "text-zinc-400" },
  { label: "Pengguna Aktif", value: "2,605", icon: ShieldCheck, color: "text-emerald-500" },
  { label: "Ditangguhkan", value: "145", icon: AlertTriangle, color: "text-rose-500" },
  { label: "Baru Hari Ini", value: "12", icon: UserPlus, color: "text-gold" },
];

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

const usersData = [
  { 
    id: "USR-001", 
    name: "Alexander Pierce", 
    email: "alexander@example.com", 
    role: "Super Admin", 
    status: "Active",
    joined: "12 Okt 2024",
    lastActive: "2 Jam yang lalu"
  },
  { 
    id: "USR-042", 
    name: "Sarah Jenkins", 
    email: "sarah.j@example.com", 
    role: "Breeder", 
    status: "Active",
    joined: "05 Okt 2024",
    lastActive: "5 Menit yang lalu"
  },
  { 
    id: "USR-156", 
    name: "Michael Chen", 
    email: "m.chen@example.com", 
    role: "Buyer", 
    status: "Pending",
    joined: "22 Sep 2024",
    lastActive: "1 Hari yang lalu"
  },
  { 
    id: "USR-089", 
    name: "Elena Rodriguez", 
    email: "elena.r@example.com", 
    role: "Breeder", 
    status: "Suspended",
    joined: "15 Agu 2024",
    lastActive: "3 Minggu yang lalu"
  },
  { 
    id: "USR-201", 
    name: "David Smith", 
    email: "d.smith@example.com", 
    role: "Buyer", 
    status: "Active",
    joined: "10 Jul 2024",
    lastActive: "12 Jam yang lalu"
  },
];

export default function UserManagementPage() {
  const [view, setView] = useState<"list" | "grid">("list");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Super Admin": return "bg-black text-white";
      case "Breeder": return "bg-gold text-black";
      case "Buyer": return "bg-zinc-100 text-zinc-900";
      default: return "bg-zinc-50 text-zinc-400";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-emerald-500";
      case "Suspended": return "bg-rose-500";
      case "Pending": return "bg-amber-500";
      default: return "bg-zinc-300";
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-black">Manajemen Pengguna</h1>
          <p className="text-zinc-500 font-medium mt-2">Kelola semua profil dan izin pengguna platform.</p>
        </div>
        
        <button className="btn-gold flex items-center justify-center gap-3 px-8 py-4 text-[10px] uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all">
          <Plus className="h-4 w-4" />
          Tambah Pengguna Baru
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="premium-card p-8 group">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-zinc-50 rounded-2xl group-hover:bg-gold/10 transition-colors">
                  <Icon className={`h-6 w-6 ${stat.color} transition-colors`} />
                </div>
                <div className="h-1 w-12 bg-zinc-50 rounded-full overflow-hidden">
                  <div className={`h-full ${stat.color.replace('text-', 'bg-')} w-2/3`} />
                </div>
              </div>
              <p className="premium-label">{stat.label}</p>
              <p className="text-3xl font-black text-black">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Cari nama, email, atau ID..." 
              className="bg-white border border-zinc-100 rounded-xl py-3 pl-12 pr-6 text-xs font-medium w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all"
            />
          </div>
          <button className="p-3 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors">
            <Filter className="h-4 w-4 text-zinc-600" />
          </button>
        </div>

        <div className="flex items-center gap-2 p-1 bg-zinc-100 rounded-xl">
          <button 
            onClick={() => setView("list")}
            className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-white shadow-sm text-black" : "text-zinc-400 hover:text-zinc-600"}`}
          >
            <List className="h-4 w-4" />
          </button>
          <button 
            onClick={() => setView("grid")}
            className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-white shadow-sm text-black" : "text-zinc-400 hover:text-zinc-600"}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Pengguna</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Role</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Status</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Tanggal Bergabung</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Aktif Terakhir</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-zinc-400 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {usersData.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center font-black text-xs border border-zinc-200">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-black text-black mb-0.5">{user.name}</p>
                        <p className="text-[10px] font-bold text-zinc-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${getRoleBadge(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${getStatusColor(user.status)}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-[10px] font-bold text-zinc-500">
                    {user.joined}
                  </td>
                  <td className="px-8 py-6 text-[10px] font-bold text-zinc-400 italic">
                    {user.lastActive}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-black" title="View Profile">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-gold" title="Quick Toggle">
                        <Toggle className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedUser(user);
                          setShowDeleteModal(true);
                        }}
                        className="p-2 hover:bg-rose-50 rounded-lg transition-colors text-zinc-400 hover:text-rose-600" 
                        title="Delete Account"
                      >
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

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 text-center">
              <div className="h-20 w-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-rose-100">
                <AlertTriangle className="h-10 w-10 text-rose-500" />
              </div>
              <h3 className="text-2xl font-black text-black mb-4 tracking-tight">Konfirmasi Hapus Akun</h3>
              <p className="text-zinc-500 font-medium leading-relaxed mb-10">
                Tindakan ini tidak dapat dibatalkan. Menghapus akun <span className="font-black text-black italic">"{selectedUser?.name}"</span> akan menghapus semua data burung, transaksi, dan riwayat secara permanen dari sistem.
              </p>
              
              <div className="flex flex-col gap-3">
                <button 
                  className="w-full bg-rose-600 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-rose-200 hover:bg-rose-700 transition-all active:scale-95"
                  onClick={() => setShowDeleteModal(false)}
                >
                  DELETE PERMANENTLY
                </button>
                <button 
                  className="w-full bg-zinc-50 text-zinc-500 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-100 transition-all active:scale-95"
                  onClick={() => setShowDeleteModal(false)}
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
