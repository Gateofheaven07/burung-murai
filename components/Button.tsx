import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "gold" | "outline";
}

export default function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-primary text-white",
    gold: "btn-gold",
    outline: "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10",
  };

  return (
    <button 
      className={`${variants[variant]} rounded-lg font-black uppercase tracking-widest transition-all ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
