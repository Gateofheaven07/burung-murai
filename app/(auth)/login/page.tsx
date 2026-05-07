"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Lock, CheckCircle2 } from "lucide-react";
import Button from "@/components/Button";

export default function LoginPage() {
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
          <p className="text-xl text-white/80 font-medium max-w-md leading-relaxed">
            The Premier Marketplace for <span className="text-white font-bold italic underline decoration-gold">Championship Pedigrees</span>.
          </p>
          
          <div className="mt-12 flex gap-8">
            <div className="flex flex-col">
              <span className="text-gold font-bold text-2xl tracking-tight">100%</span>
              <span className="text-white/60 text-xs uppercase tracking-widest font-bold">Verified Breeds</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gold font-bold text-2xl tracking-tight">Elite</span>
              <span className="text-white/60 text-xs uppercase tracking-widest font-bold">Global Auctions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-24 bg-gray-sophisticated/30">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 lg:hidden">
             <h1 className="text-3xl font-black tracking-tighter text-foreground uppercase italic">
              Murai <span className="text-gold">Elite</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-4xl font-black text-foreground tracking-tight mb-2">Access Portal</h2>
            <p className="text-on-surface-variant font-medium italic">Welcome back to the pinnacle of avian trading.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                <Mail className="w-3 h-3 text-gold" /> Email Address
              </label>
              <input
                type="email"
                placeholder="breeder@muraielite.com"
                className="w-full bg-white border border-black/5 rounded-lg px-4 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                  <Lock className="w-3 h-3 text-gold" /> Password
                </label>
                <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-gold hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full bg-white border border-black/5 rounded-lg px-4 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all shadow-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-gold" id="remember" />
              <label htmlFor="remember" className="text-xs font-bold text-on-surface-variant cursor-pointer">
                Remember my session
              </label>
            </div>

            <div className="pt-2 space-y-4">
              <Button variant="gold" className="w-full py-5 text-sm shadow-xl shadow-gold/10 hover:shadow-gold/20 active:scale-[0.98]">
                Authorize Entry
              </Button>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-black/5"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase font-black tracking-widest">
                  <span className="bg-transparent px-4 text-on-surface-variant/40 italic">or continue with</span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-3 bg-white border border-black/5 rounded-lg py-4 text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google Authentication
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-xs font-bold text-on-surface-variant">
              New to the Elite?{" "}
              <Link href="/register" className="text-gold uppercase tracking-widest font-black hover:underline">
                Apply for Access
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
