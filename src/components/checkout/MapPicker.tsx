'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Search, Check, Loader2 } from 'lucide-react';
import dynamic from 'next/dynamic';

// Next.js: Entire Leaflet logic must be dynamically imported with { ssr: false }
// This prevents the "Window is not defined" or hook Errors during build/render.
const InteractiveMap = dynamic(() => import('@/components/checkout/InteractiveMap'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-black-deep flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-gold-base animate-spin" />
    </div>
  )
});

interface MapPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (address: string) => void;
}

export default function MapPicker({ isOpen, onClose, onConfirm }: MapPickerProps) {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [coords, setCoords] = useState<[number, number]>([23.6345, -102.5528]); // Center of Mexico default
  const [address, setAddress] = useState('');
  const [hasSelected, setHasSelected] = useState(false);

  // Search Address using Nominatim
  const searchAddress = async (query: string) => {
    if (!query || query.length < 3) return;
    setLoading(true);
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
      const data = await resp.json();
      setSuggestions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSuggestion = (s: any) => {
    const lat = parseFloat(s.lat);
    const lon = parseFloat(s.lon);
    setCoords([lat, lon]);
    setAddress(s.display_name);
    setSearch(s.display_name);
    setSuggestions([]);
    setHasSelected(true);
  };

  const handleConfirm = () => {
    if (address) {
      onConfirm(address);
      onClose();
    }
  };

  // Debounced search logic
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search && search.length > 3 && !hasSelected) {
        searchAddress(search);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [search, hasSelected]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-5xl bg-black-deep border border-white/10 overflow-hidden flex flex-col relative h-full md:h-[85vh] z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black-soft/80 backdrop-blur-xl shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-gold-base/20 flex items-center justify-center text-gold-base shadow-[0_0_15px_rgba(201,169,110,0.1)]">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="text-xl font-display text-gradient-gold uppercase tracking-widest">Localizador L'Essence</h3>
                <p className="text-[10px] text-cream/40 uppercase tracking-[0.2em] font-medium">Ubica tu Maison en el mapa</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full flex items-center justify-center text-cream/30 hover:text-white hover:bg-white/5 transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-grow flex flex-col md:flex-row overflow-hidden relative">
            {/* Sidebar */}
            <div className="w-full md:w-[340px] p-8 flex flex-col gap-8 bg-black/60 backdrop-blur-md border-r border-white/5 overflow-y-auto scrollbar-hide z-20">
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.4em] text-gold-dark font-bold mb-3 block">Dirección de Entrega</label>
                  <div className="relative group">
                    <input 
                      type="text"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setHasSelected(false);
                      }}
                      placeholder="Calle, Ciudad, Estado..."
                      className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-5 pr-14 text-cream focus:outline-none focus:border-gold-base/50 focus:bg-gold-base/[0.03] placeholder:text-cream/20 text-xs transition-all font-light"
                    />
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gold-base/40">
                      {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
                    </div>
                  </div>
                </div>

                {/* Suggestions */}
                <AnimatePresence>
                  {suggestions.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-black-soft border border-gold-base/20 max-h-[250px] overflow-y-auto custom-scrollbar shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                    >
                      {suggestions.map((s, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSelectSuggestion(s)}
                          className="w-full text-left p-4 hover:bg-gold-base/10 transition-all group flex gap-4 border-b border-white/5 last:border-0"
                        >
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-gold-base/20 transition-colors">
                            <MapPin size={12} className="text-gold-base/40 group-hover:text-gold-base" />
                          </div>
                          <span className="text-[10px] text-cream/60 group-hover:text-cream leading-relaxed tracking-wide transition-colors">{s.display_name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {address && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-gold-base/5 border border-gold-base/10 space-y-3 mt-auto relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-2 opacity-5">
                    <Check size={40} />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-base font-bold flex items-center gap-2">
                    <Check size={12} /> Ubicación Detectada
                  </p>
                  <p className="text-xs text-cream/70 leading-relaxed font-light">{address}</p>
                </motion.div>
              )}

              <button 
                onClick={handleConfirm}
                disabled={!address || loading}
                className="w-full bg-gold-base text-black py-5 uppercase tracking-[0.4em] text-[11px] font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-3 disabled:opacity-20 disabled:grayscale btn-luxury-gold !px-0"
              >
                {loading ? 'Confirmando...' : 'Confirmar Ubicación'}
                <Check size={16} />
              </button>
            </div>

            {/* Map Area */}
            <div className="flex-grow relative bg-[#050505]">
              <InteractiveMap 
                center={coords} 
                onAddressSelect={(addr, lat, lon) => {
                  setAddress(addr);
                  setCoords([lat, lon]);
                  setHasSelected(true);
                  setSearch(addr);
                }}
              />
              
              {/* Scan Overlay */}
              <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
                <motion.div 
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-gold-base/5 to-transparent shadow-[0_0_50px_rgba(201,169,110,0.05)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
