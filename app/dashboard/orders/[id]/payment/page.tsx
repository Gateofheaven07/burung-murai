"use client";

import React, { useState, useEffect } from "react";
import { 
  ChevronRight, 
  Copy, 
  Clock, 
  Upload, 
  CheckCircle2, 
  Info,
  CreditCard,
  Building2,
  FileText,
  Timer
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function UploadPaymentProofPage() {
  const params = useParams();
  const orderId = params.id || "#MB-2024-001";
  
  const [timeLeft, setTimeLeft] = useState(86399); // 24 hours in seconds
  const [isCopied, setIsCopied] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Stepper */}
      <div className="flex items-center justify-between px-10">
        {[
          { label: "Pesan", active: true, completed: true },
          { label: "Bayar", active: true, completed: false },
          { label: "Verifikasi", active: false, completed: false },
          { label: "Pengiriman", active: false, completed: false },
          { label: "Selesai", active: false, completed: false },
        ].map((step, i, arr) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-3 relative">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-black transition-all duration-500 ${
                step.completed ? "bg-emerald-500 text-white" :
                step.active ? "bg-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]" :
                "bg-zinc-100 text-zinc-400"
              }`}>
                {step.completed ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${
                step.active ? "text-black" : "text-zinc-400"
              }`}>{step.label}</span>
            </div>
            {i < arr.length - 1 && (
              <div className={`flex-1 h-[2px] mb-8 transition-all duration-1000 ${
                arr[i+1].active ? "bg-gold" : "bg-zinc-100"
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Order & Timer */}
        <div className="lg:col-span-2 space-y-10">
          {/* Order Summary Card */}
          <div className="premium-card overflow-hidden">
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-1">Order Summary</p>
                <h2 className="text-2xl font-black text-black">{orderId}</h2>
              </div>
              <div className="px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                <Clock className="h-3 w-3" />
                Menunggu Pembayaran
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-8 mb-10">
                <div className="h-24 w-24 bg-zinc-50 rounded-2xl overflow-hidden relative shadow-inner">
                  <Image src="/images/birds/bird-1.png" alt="Murai" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-black">Murai Batu Medan Jawara</h3>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Super Premium Grade A</p>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="text-center px-4 py-2 bg-zinc-50 rounded-xl">
                      <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter">Tail</p>
                      <p className="text-xs font-black text-black">27cm</p>
                    </div>
                    <div className="text-center px-4 py-2 bg-zinc-50 rounded-xl">
                      <p className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter">Age</p>
                      <p className="text-xs font-black text-black">18 Months</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8 border-t border-zinc-50">
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px]">Harga Burung</span>
                  <span className="font-black text-black">Rp 4.400.000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px]">Biaya Pengiriman</span>
                  <span className="font-black text-black">Rp 100.000</span>
                </div>
                <div className="pt-4 flex justify-between items-center border-t border-zinc-100">
                  <span className="font-black text-black uppercase tracking-[0.2em] text-[10px]">Total Pembayaran</span>
                  <span className="text-3xl font-black text-black tracking-tighter">Rp 4.500.000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="bg-black rounded-[40px] p-12 text-center relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-[10px] font-black text-gold uppercase tracking-[0.4em] mb-6">Sisa Waktu Pembayaran</p>
              <div className="flex items-center justify-center gap-4">
                <Timer className="h-10 w-10 text-rose-500 animate-pulse" />
                <span className="text-6xl font-black text-rose-500 tracking-tighter tabular-nums">
                  {formatTime(timeLeft)}
                </span>
              </div>
              <p className="text-zinc-500 text-xs font-medium mt-6">
                Selesaikan pembayaran sebelum waktu habis untuk menghindari pembatalan otomatis.
              </p>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-transparent opacity-20 pointer-events-none" />
          </div>
        </div>

        {/* Right Column: Bank & Upload */}
        <div className="space-y-10">
          {/* Payment Method Card */}
          <div className="premium-card p-10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-black text-black">Bank Transfer</h4>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Bank Central Asia (BCA)</p>
              </div>
            </div>

            <div className="p-6 bg-zinc-50 rounded-2xl space-y-4">
              <div>
                <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1">Nomor Rekening</p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-black text-black tracking-widest">8820 9882 11</p>
                  <button 
                    onClick={() => copyToClipboard("8820988211")}
                    className={`p-2 rounded-lg transition-all ${isCopied ? "bg-emerald-500 text-white" : "bg-white text-zinc-400 hover:text-black shadow-sm"}`}
                  >
                    {isCopied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1">Nama Rekening</p>
                <p className="text-sm font-black text-black uppercase">A/N Murai Elite Indonesia</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50/50 rounded-xl">
              <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
                Gunakan nominal yang sesuai hingga 3 digit terakhir untuk mempercepat proses verifikasi.
              </p>
            </div>
          </div>

          {/* Upload Form */}
          <div className="premium-card p-10">
            <h4 className="text-sm font-black text-black uppercase tracking-widest mb-8">Upload Bukti Bayar</h4>
            
            <div className="space-y-6">
              <div 
                className={`border-2 border-dashed rounded-[32px] p-10 text-center transition-all cursor-pointer group ${
                  selectedFile ? "border-emerald-500 bg-emerald-50/10" : "border-zinc-100 hover:border-gold hover:bg-zinc-50"
                }`}
                onClick={() => document.getElementById("receipt-upload")?.click()}
              >
                <input 
                  type="file" 
                  id="receipt-upload" 
                  className="hidden" 
                  onChange={handleFileChange}
                  accept="image/*"
                />
                {selectedFile ? (
                  <div className="space-y-3">
                    <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                      <FileText className="h-8 w-8 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-black">{selectedFile.name}</p>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="h-16 w-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto group-hover:bg-gold/10 group-hover:scale-110 transition-all duration-500">
                      <Upload className="h-8 w-8 text-zinc-300 group-hover:text-gold" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-black">Pilih File Foto</p>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">JPG, PNG (Max 5MB)</p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block mb-3">Catatan (Opsional)</label>
                <textarea 
                  placeholder="Contoh: Pembayaran dari rek Mandiri a/n Hasan"
                  className="w-full bg-zinc-50 border-none rounded-2xl p-4 text-xs font-medium focus:ring-1 focus:ring-gold min-h-[100px] resize-none"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button className="w-full btn-gold py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-gold/20 active:scale-95 transition-all">
                Kirim Konfirmasi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
