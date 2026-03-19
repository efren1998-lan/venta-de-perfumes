"use client";

import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useState } from 'react';
import Link from 'next/link';
import { Trash, Plus, Minus, ShoppingBag, CreditCard } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { FadeInUp } from '@/components/motion';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getCartTotal, clearCart } = useCartStore();
  const { user, token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    if (!user || !token) { router.push('/login'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ items: items.map(i => ({ productId: i.id, quantity: i.quantity })) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al procesar');
      setSuccess(true); clearCart();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="animate-pulse-gold w-20 h-20 rounded-full border border-gold-500/30 bg-gold-700/10 flex items-center justify-center mb-8">
          <ShoppingBag size={32} weight="light" className="text-gold-400" />
        </div>
        <span className="label-eyebrow mb-4">Confirmación</span>
        <h1 className="text-4xl font-light text-white mb-4">Merci. Su pedido fue recibido.</h1>
        <p className="text-gray-400 mb-10 max-w-md font-light text-sm leading-relaxed">Su fragancia será preparada con el mayor cuidado y enviada a su dirección. Recibirá un correo de confirmación en breve.</p>
        <Link href="/catalog" className="btn-outline rounded-none text-[10px]">Continuar Explorando</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-12">
        <span className="label-eyebrow mb-4">Tu selección</span>
        <h1 className="text-4xl md:text-5xl font-light text-white">
          Carrito de <em className="text-gradient-gold">Compra</em>
        </h1>
        <div className="divider-muted mt-6" />
      </div>

      {items.length === 0 ? (
        <div className="max-w-lg mx-auto px-6 text-center py-20">
          <ShoppingBag size={48} weight="light" className="text-gray-700 mx-auto mb-6" />
          <h3 className="text-2xl font-light text-white mb-3">Tu carrito está vacío</h3>
          <p className="text-gray-500 text-sm mb-8 font-light">Todavía no has hecho tu elección. Explora nuestra colección.</p>
          <Link href="/catalog" className="btn-gold rounded-none">Explorar Colección</Link>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-8">

          {/* Items */}
          <div className="flex-1 space-y-0 border border-white/[0.05]">
            {items.map((item, idx) => (
              <div key={item.id} className={`flex gap-5 p-6 group ${idx > 0 ? 'border-t border-white/[0.05]' : ''} hover:bg-charcoal-900/30 transition-colors`}>
                {/* Thumbnail */}
                <div className="w-20 h-20 shrink-0 overflow-hidden bg-charcoal-900">
                  {item.imageUrl
                    ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-gray-700 text-xs">—</div>
                  }
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-semibold text-sm">{item.name}</h3>
                      <p className="text-[9px] text-gray-600 uppercase tracking-widest mt-0.5">Eau de Parfum · 50ml</p>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-600 hover:text-red-400 transition-colors p-1">
                      <Trash size={15} weight="light" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty */}
                    <div className="flex items-center gap-3 border border-white/[0.08]">
                      <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gold-400 transition-colors">
                        <Minus size={12} weight="bold" />
                      </button>
                      <span className="text-white text-sm w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gold-400 transition-colors">
                        <Plus size={12} weight="bold" />
                      </button>
                    </div>
                    <span className="text-gold-500 font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="border border-white/[0.06] p-7 sticky top-28">
              <h2 className="text-lg font-semibold text-white mb-6 pb-5 border-b border-white/[0.06]">Resumen</h2>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Envío</span>
                  <span className="text-gold-500">Gratuito</span>
                </div>
                <div className="flex justify-between text-gray-600 text-xs">
                  <span>Impuestos incluidos</span>
                </div>
              </div>

              <div className="border-t border-white/[0.06] pt-5 mb-7">
                <div className="flex justify-between text-white font-medium">
                  <span>Total</span>
                  <span className="text-gold-400 text-lg">${getCartTotal().toFixed(2)}</span>
                </div>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-500/30 text-red-300 p-3 text-xs mb-4">{error}</div>
              )}

              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-gold w-full rounded-none justify-center gap-2 disabled:opacity-40"
              >
                <CreditCard size={15} weight="light" />
                {loading ? 'Procesando...' : (user ? 'Finalizar Compra' : 'Ingresar para Pagar')}
              </button>

              <div className="mt-5 text-center text-[9px] uppercase tracking-widest text-gray-600">
                Pago seguro · Cifrado SSL
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.05] text-center">
                <Link href="/catalog" className="text-[10px] uppercase tracking-widest text-gray-600 hover:text-gold-500 transition-colors">
                  ← Continuar Comprando
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
