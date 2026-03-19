'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Wind } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const trends = ['Oud Noir', 'Rose de Minuit', 'Jardin de Grasse'];
const families = ['Oriental', 'Amaderada', 'Floral', 'Cítrica', 'Aromática'];

export default function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 500);
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 w-screen h-screen z-[9999] bg-black-deep/98 backdrop-blur-3xl flex flex-col"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Header Controls */}
          <div className="w-full flex justify-end px-8 pt-8 md:px-12 md:pt-12">
            <button
              onClick={onClose}
              className="group flex items-center gap-4 text-muted hover:text-cream transition-all duration-500"
            >
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-[0.5em] font-black leading-none">Cerrar</span>
                <span className="text-[7px] text-gold-base/50 uppercase tracking-[0.2em] mt-1">ESC</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-base/40 transition-all duration-500 overflow-hidden relative">
                <X size={18} strokeWidth={1} />
                <div className="absolute inset-0 bg-gold-base/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </div>
            </button>
          </div>

          {/* Main Content Area */}
          <div className="flex-grow flex flex-col items-center justify-center px-6 -mt-20">
            <div className="w-full max-w-4xl mx-auto">
              
              {/* Context Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center gap-4 mb-16"
              >
                <div className="h-px w-8 bg-gold-base/20" />
                <Wind size={16} className="text-gold-base opacity-40" strokeWidth={1} />
                <p className="text-[10px] uppercase tracking-[0.6em] font-black text-gold-base/60">Buscador de Fragancias</p>
                <div className="h-px w-8 bg-gold-base/20" />
              </motion.div>

              {/* Input Group */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative mb-20 group"
              >
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 text-gold-base/30 group-focus-within:text-gold-base transition-colors duration-500">
                  <Search size={28} strokeWidth={1} />
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar notas, aromas o familias..."
                  className="w-full bg-transparent border-b border-white/10 py-8 pl-12 pr-20 text-3xl md:text-5xl font-light text-cream focus:outline-none focus:border-gold-base transition-all duration-700 placeholder:text-white/5"
                />
                
                {query && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute right-0 top-1/2 -translate-y-1/2"
                  >
                    <Link
                      href={`/catalog?q=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="btn-luxury px-6 py-3 border-gold-base/50 text-gold-base hover:bg-gold-base hover:text-black-deep flex items-center gap-3 group/btn"
                    >
                      Explorar
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                )}
                
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gold-base group-focus-within:w-full transition-all duration-1000 ease-out" />
              </motion.div>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                {/* Column 1: Trends */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h4 className="text-[11px] uppercase tracking-[0.4em] font-black text-gold-base mb-8 flex items-center gap-3 italic">
                    <span className="w-1.5 h-1.5 bg-gold-base rounded-full" />
                    Tendencias
                  </h4>
                  <ul className="space-y-6">
                    {trends.map((item, i) => (
                      <li key={item}>
                        <button
                          onClick={() => { setQuery(item); }}
                          className="group flex items-center gap-6 text-left"
                        >
                          <span className="text-[10px] font-mono text-muted/30">0{i+1}</span>
                          <span className="text-xl md:text-2xl font-light text-muted hover:text-gold-base transition-all duration-300 transform group-hover:translate-x-2">{item}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Column 2: Families */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h4 className="text-[11px] uppercase tracking-[0.4em] font-black text-gold-base mb-8 flex items-center gap-3 italic">
                    <span className="w-1.5 h-1.5 bg-gold-base rounded-full" />
                    Familias Olfativas
                  </h4>
                  <div className="flex flex-wrap gap-4">
                    {families.map((item) => (
                      <button
                        key={item}
                        onClick={() => { setQuery(item); }}
                        className="px-6 py-3 border border-white/5 text-[10px] uppercase tracking-[0.25em] font-bold text-muted hover:border-gold-base hover:text-gold-base transition-all duration-300 hover:bg-gold-base/5"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

            </div>
          </div>

          {/* Footer Accreditation */}
          <div className="w-full flex justify-center pb-12 opacity-20 grayscale">
            <p className="text-[9px] uppercase tracking-[0.5em] font-black text-cream">L'ESSENCE · Excellence Parfumerie</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
