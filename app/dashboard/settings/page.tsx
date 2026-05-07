"use client";

import React, { useState } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Globe, 
  Coins, 
  Bell, 
  ShieldAlert,
  Camera,
  Check
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black tracking-tight text-primary">Settings</h1>
        <p className="mt-2 text-zinc-500 font-medium">Manage your account preferences and security settings.</p>
      </div>

      {/* Profile Section */}
      <section className="bg-white rounded-[32px] border border-black/5 shadow-premium p-8 lg:p-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="relative group">
            <div className="h-32 w-32 rounded-full overflow-hidden bg-zinc-100 border-4 border-white shadow-xl relative">
              <Image 
                src="/images/birds/bird-4.png" 
                alt="Profile" 
                fill 
                className="object-cover" 
              />
            </div>
            <button className="absolute bottom-0 right-0 h-10 w-10 bg-gold text-black rounded-full flex items-center justify-center border-4 border-white shadow-lg hover:scale-110 transition-transform">
              <Camera className="h-4 w-4" />
            </button>
          </div>

          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-black tracking-tight">Budi Santoso</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              <span className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-gold" />
                Elite Breeder
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Bandung, Indonesia
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.2em] pt-4">Member since May 2024</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Personal Information */}
        <section className="bg-white rounded-[32px] border border-black/5 shadow-premium p-8 space-y-8">
          <h3 className="text-lg font-black tracking-tight flex items-center gap-3">
            <User className="h-5 w-5 text-gold" />
            Personal Information
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
                <input type="text" defaultValue="Budi Santoso" className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
                <input type="email" defaultValue="budi.elite@aviary.com" className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
                <input type="text" defaultValue="+62 812 3456 7890" className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* Account Security */}
        <section className="bg-white rounded-[32px] border border-black/5 shadow-premium p-8 space-y-8">
          <h3 className="text-lg font-black tracking-tight flex items-center gap-3">
            <Lock className="h-5 w-5 text-gold" />
            Account Security
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Current Password</label>
              <input type="password" placeholder="••••••••••••" className="w-full px-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">New Password</label>
              <input type="password" placeholder="Enter new password" className="w-full px-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Confirm Password</label>
              <input type="password" placeholder="Repeat new password" className="w-full px-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold transition-colors" />
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="bg-white rounded-[32px] border border-black/5 shadow-premium p-8 space-y-8">
          <h3 className="text-lg font-black tracking-tight flex items-center gap-3">
            <Globe className="h-5 w-5 text-gold" />
            Preferences
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Language</label>
              <select className="w-full px-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold appearance-none cursor-pointer">
                <option>Bahasa Indonesia</option>
                <option>English (US)</option>
                <option>English (UK)</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Currency Display</label>
              <div className="relative">
                <Coins className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
                <select className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-black/5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold appearance-none cursor-pointer">
                  <option>IDR (Rupiah)</option>
                  <option>USD (Dollar)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-white rounded-[32px] border border-black/5 shadow-premium p-8 space-y-8">
          <h3 className="text-lg font-black tracking-tight flex items-center gap-3">
            <Bell className="h-5 w-5 text-gold" />
            Notifications
          </h3>
          
          <div className="space-y-6">
            {[
              { id: 'email', label: 'Email Notifications', desc: 'Updates about your orders and auction bids.' },
              { id: 'sms', label: 'SMS Alerts', desc: 'Urgent security alerts and shipping updates.' },
              { id: 'push', label: 'App Push Notifications', desc: 'Real-time notifications for live auctions.' },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-black tracking-tight">{item.label}</p>
                  <p className="text-[10px] text-zinc-500 font-medium mt-1">{item.desc}</p>
                </div>
                <button 
                  onClick={() => toggleNotification(item.id as keyof typeof notifications)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifications[item.id as keyof typeof notifications] ? "bg-gold" : "bg-zinc-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      notifications[item.id as keyof typeof notifications] ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-black/5">
        <button className="text-xs font-black uppercase tracking-widest text-red-500 hover:text-red-600 transition-colors">
          Deactivate My Account
        </button>
        
        <div className="flex gap-4 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none py-4 px-10 text-xs border-black/10 text-black hover:bg-zinc-50">Cancel</Button>
          <Button variant="gold" className="flex-1 md:flex-none py-4 px-12 text-xs shadow-[0_10px_20px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2">
            Save Changes
            <Check className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
