"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Trash2, Plus, Minus, CreditCard, Landmark, Wallet, Upload, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

const cartItems = [
  {
    id: 1,
    name: "Crimson Shadow",
    category: "Murai Batu Medan",
    attributes: "Age: 18 Months | Tail Length: 27cm",
    price: 1200,
    image: "/images/birds/bird-1.png",
    quantity: 1,
  },
  {
    id: 2,
    name: "Midnight Song",
    category: "Murai Batu Nias",
    attributes: "Age: 24 Months | Tail Length: 22cm",
    price: 950,
    image: "/images/birds/bird-2.png",
    quantity: 1,
  },
];

export default function CartPage() {
  const [items, setItems] = useState(cartItems);
  const [paymentMethod, setPaymentMethod] = useState("bank");

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 150;
  const insurance = 80;
  const total = subtotal + shipping + insurance;

  const updateQuantity = (id: number, delta: number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-4xl font-black tracking-tight mb-12">Review Your Selection</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column: Cart & Shipping */}
          <div className="flex-1 space-y-12">
            {/* Cart Items */}
            <section>
              <h2 className="premium-label mb-6">Shopping Cart</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="dark-surface p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6">
                    <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-zinc-800">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-lg font-black tracking-tight">{item.name}</h3>
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">{item.category}</p>
                      <p className="text-[10px] text-zinc-600 mt-2 font-medium">{item.attributes}</p>
                    </div>
                    <div className="flex items-center gap-4 bg-zinc-900 px-4 py-2 rounded-full border border-white/5">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-zinc-400 hover:text-gold"><Minus className="h-4 w-4" /></button>
                      <span className="text-sm font-black w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-zinc-400 hover:text-gold"><Plus className="h-4 w-4" /></button>
                    </div>
                    <div className="text-right min-w-[100px]">
                      <p className="text-lg font-black tracking-tight text-gold">${(item.price * item.quantity).toLocaleString()}</p>
                      <button onClick={() => removeItem(item.id)} className="text-zinc-600 hover:text-red-500 mt-2 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="dark-surface p-12 text-center rounded-2xl">
                    <p className="text-zinc-500 font-black uppercase tracking-widest text-sm">Your cart is empty</p>
                    <Button variant="gold" className="mt-6 px-8 py-4 text-xs" onClick={() => window.location.href = '/catalog'}>Return to Catalog</Button>
                  </div>
                )}
              </div>
            </section>

            {/* Shipping Form */}
            <section className="space-y-8">
              <h2 className="premium-label">Shipping & Handling</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="premium-label !mb-0 !text-[8px]">Full Name</label>
                  <input type="text" placeholder="Recipient Name" className="w-full premium-input" />
                </div>
                <div className="space-y-2">
                  <label className="premium-label !mb-0 !text-[8px]">Phone Number</label>
                  <input type="text" placeholder="+62 (555) 000-0000" className="w-full premium-input" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="premium-label !mb-0 !text-[8px]">Delivery Address</label>
                  <input type="text" placeholder="Street Address" className="w-full premium-input" />
                </div>
                <div className="grid grid-cols-3 md:col-span-2 gap-4">
                  <input type="text" placeholder="City" className="premium-input" />
                  <input type="text" placeholder="State" className="premium-input" />
                  <input type="text" placeholder="ZIP" className="premium-input" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="premium-label !mb-0 !text-[8px]">Special Delivery Notes</label>
                  <textarea placeholder="Instructions for secure bird transport..." className="w-full premium-input min-h-[100px] resize-none" />
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Summary & Payment */}
          <div className="w-full lg:w-[400px] space-y-8">
            <div className="dark-surface p-8 rounded-3xl sticky top-32">
              <h2 className="premium-label mb-8">Order Summary</h2>
              
              <div className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Premium Shipping</span>
                  <span className="text-white">${shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance</span>
                  <span className="text-white">${insurance.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5">
                <div className="flex justify-between items-end">
                  <span className="premium-label !mb-0">Total Due</span>
                  <span className="text-4xl font-black text-gold tracking-tighter">${total.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-12 space-y-6">
                <h3 className="premium-label">Payment Method</h3>
                <div className="flex gap-2">
                  {[
                    { id: 'bank', icon: Landmark, label: 'Bank' },
                    { id: 'card', icon: CreditCard, label: 'Card' },
                    { id: 'wallet', icon: Wallet, label: 'E-Wallet' },
                  ].map((method) => (
                    <button 
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === method.id 
                        ? "border-gold bg-gold/5 text-gold" 
                        : "border-white/5 bg-white/5 text-zinc-500 hover:border-white/10"
                      }`}
                    >
                      <method.icon className="h-5 w-5" />
                      <span className="text-[8px] font-black uppercase tracking-widest">{method.label}</span>
                    </button>
                  ))}
                </div>

                {/* Upload Section */}
                <div className="mt-8 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center group hover:border-gold/30 transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto mb-4 text-zinc-500 group-hover:text-gold transition-colors">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">Upload Payment Proof</p>
                  <p className="text-[8px] text-zinc-600 mt-2 font-medium">JPEG, PNG or PDF (Max 5MB)</p>
                </div>
              </div>

              <Button variant="gold" className="w-full mt-12 py-6 text-sm flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                Place Order & Upload
                <ShieldCheck className="h-5 w-5" />
              </Button>

              <p className="mt-6 text-[8px] text-center text-zinc-600 font-bold uppercase tracking-[0.2em] leading-relaxed">
                By placing this order, you agree to the <br /> Murai Elite Championship Purchase Agreement.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
