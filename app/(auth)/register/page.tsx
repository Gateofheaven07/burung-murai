"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Mail, Lock, Phone, ShieldCheck } from "lucide-react";
import Button from "@/components/Button";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel: Brand Visual */}
      <div className="relative hidden w-1/2 lg:block">
        <Image
          src="/images/auth-bg.png"
          alt="Murai Elite Premium"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-16 left-16 right-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-1 border-l-4 border-gold" />
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">
              Murai <span className="text-gold">Elite</span>
            </h1>
          </div>
          <h2 className="text-3xl font-black text-white mb-4 tracking-tight">Breeder Application</h2>
          <p className="text-lg text-white/70 font-medium max-w-sm leading-relaxed mb-8">
            Join the world's most exclusive network of professional Murai Batu breeders and collectors.
          </p>
          
          <ul className="space-y-4">
            {[
              "Direct access to championship lineages",
              "Secure escrow for high-value trades",
              "Verified pedigree certification",
              "Exclusive auction invitations"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-white/90 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-gold" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Panel: Registration Form */}
      <div className="flex w-full flex-col justify-center px-8 py-12 lg:w-1/2 lg:px-24 bg-gray-sophisticated/30 overflow-y-auto">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 lg:hidden">
             <h1 className="text-3xl font-black tracking-tighter text-foreground uppercase italic">
              Murai <span className="text-gold">Elite</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-4xl font-black text-foreground tracking-tight mb-2">Apply for Access</h2>
            <p className="text-on-surface-variant font-medium italic">Your journey to the championship begins here.</p>
          </div>

          <form className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                  <User className="w-3 h-3 text-gold" /> Full Name
                </label>
                <input
                  type="text"
                  placeholder="Arip Murai"
                  className="w-full bg-white border border-black/5 rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                  <Phone className="w-3 h-3 text-gold" /> Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+62 812..."
                  className="w-full bg-white border border-black/5 rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                <Mail className="w-3 h-3 text-gold" /> Email Address
              </label>
              <input
                type="email"
                placeholder="breeder@muraielite.com"
                className="w-full bg-white border border-black/5 rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                <Lock className="w-3 h-3 text-gold" /> Password
              </label>
              <input
                type="password"
                placeholder="Create a strong password"
                className="w-full bg-white border border-black/5 rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                Breeder Status
              </label>
              <select className="w-full bg-white border border-black/5 rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm appearance-none">
                <option>Professional Breeder</option>
                <option>Elite Collector</option>
                <option>Auction Enthusiast</option>
              </select>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-gold" id="terms" />
              <label htmlFor="terms" className="text-[10px] font-bold text-on-surface-variant cursor-pointer leading-tight">
                I agree to the <span className="text-gold underline">Membership Terms</span> and certify that I adhere to all avian conservation regulations.
              </label>
            </div>

            <div className="pt-4 space-y-4">
              <Button variant="gold" className="w-full py-5 text-sm shadow-xl shadow-gold/10 hover:shadow-gold/20 active:scale-[0.98]">
                Submit Application
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center border-t border-black/5 pt-8">
            <p className="text-xs font-bold text-on-surface-variant">
              Already have an account?{" "}
              <Link href="/login" className="text-gold uppercase tracking-widest font-black hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
