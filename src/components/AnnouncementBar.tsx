"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "🚚 Envío gratis en pedidos mayores a $500",
  "✨ Nueva colección primavera 2025 disponible",
  "🎁 Empaque de regalo incluido en todos los pedidos",
  "💳 6 meses sin intereses con tarjetas participantes"
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return (
    <div className={`border-b border-gold-dark/10 h-10 flex items-center justify-center overflow-hidden relative z-[60] ${
      isAuthPage ? 'bg-black/40 backdrop-blur-md' : 'bg-black-soft shadow-[0_1px_10px_rgba(0,0,0,0.5)]'
    }`}>
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold-base"
        >
          {messages[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
