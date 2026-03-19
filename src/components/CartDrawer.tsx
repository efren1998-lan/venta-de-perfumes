'use client';

import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CartDrawer() {
  const { items, isDrawerOpen, setDrawerOpen, updateQuantity, removeItem, getCartTotal } = useCartStore();

  const total = getCartTotal();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-charcoal-950/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md cart-drawer z-[101] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gold-500" />
                <h2 className="text-xl font-light text-white uppercase tracking-widest">Carrito</h2>
                <span className="bg-gold-600/20 text-gold-500 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {items.length}
                </span>
              </div>
              <button 
                onClick={() => setDrawerOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors group"
              >
                <X className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-charcoal-900 flex items-center justify-center mb-2">
                    <ShoppingBag className="w-8 h-8 text-gray-700" />
                  </div>
                  <p className="text-gray-400 font-light">Tu carrito está vacío</p>
                  <button 
                    onClick={() => setDrawerOpen(false)}
                    className="text-gold-500 text-[10px] uppercase tracking-widest font-bold hover:text-gold-400 mt-2"
                  >
                    Explorar fragancias
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 bg-charcoal-900 overflow-hidden border border-white/5">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-700">Sin imagen</div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-white text-sm font-semibold group-hover:text-gold-400 transition-colors uppercase tracking-tight">
                            {item.name}
                          </h3>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-600 hover:text-red-400 transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-gray-500 text-[10px] mt-1 uppercase tracking-widest">Eau de Parfum</p>
                      </div>
                      
                      <div className="flex justify-between items-end">
                        <div className="flex items-center border border-white/10 bg-charcoal-950 px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-gold-500 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs text-white w-8 text-center tabular-nums">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-gold-500 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-gold-500 font-semibold text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-charcoal-950/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400 font-light text-sm uppercase tracking-widest">Subtotal</span>
                  <span className="text-white text-xl font-light tracking-tight">${total.toFixed(2)}</span>
                </div>
                
                <div className="space-y-3">
                  <Link 
                    href="/checkout" 
                    onClick={() => setDrawerOpen(false)}
                    className="btn-gold w-full text-[11px] py-4 group flex items-center justify-center gap-3"
                  >
                    Finalizar Compra
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <p className="text-[9px] text-gray-500 text-center uppercase tracking-[0.2em] pt-2">
                    Envío gratuito en todas las órdenes
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
