'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MapPin, CreditCard, CheckCircle, ArrowLeft, Package, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import MapPicker from '@/components/checkout/MapPicker';

// Componentes internos (se moverán a archivos separados si crecen mucho)
const StepIndicator = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { id: 1, name: 'Información', icon: MapPin },
    { id: 2, name: 'Envío', icon: Truck },
    { id: 3, name: 'Pago', icon: CreditCard },
  ];

  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      {steps.map((step, i) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center gap-2">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                currentStep >= step.id 
                  ? 'bg-gold-base text-black shadow-[0_0_20px_rgba(201,169,110,0.4)]' 
                  : 'bg-white/5 text-cream/30 border border-white/10'
              }`}
            >
              <step.icon size={18} />
            </div>
            <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
              currentStep >= step.id ? 'text-gold-base' : 'text-cream/20'
            }`}>
              {step.name}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`h-[1px] w-12 mb-6 transition-colors duration-500 ${
              currentStep > step.id ? 'bg-gold-base' : 'bg-white/10'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const { items, getCartTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    shippingMethod: 'standard',
    cardNumber: '',
    cardExp: '',
    cardCvc: '',
  });

  const total = getCartTotal();
  const shipping = formData.shippingMethod === 'express' ? 150 : 0;
  const grandTotal = total + shipping;

  useEffect(() => {
    if (items.length === 0 && !orderSuccess) {
      router.push('/');
    }
  }, [items, orderSuccess, router]);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    // Simular API call
    setTimeout(() => {
      setLoading(false);
      setOrderSuccess(true);
      clearCart();
    }, 2500);
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-black-deep flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6"
        >
          <div className="w-20 h-20 bg-gold-base/10 rounded-full flex items-center justify-center mx-auto border border-gold-base/20">
            <CheckCircle size={40} className="text-gold-base" />
          </div>
          <h1 className="text-4xl font-display text-gradient-gold">¡Pedido Confirmado!</h1>
          <p className="text-cream/60 leading-relaxed">
            Hemos recibido tu orden. Te enviaremos un correo con los detalles del envío en breve.
          </p>
          <div className="pt-8">
            <Link 
              href="/"
              className="inline-block bg-gold-base text-black px-12 py-4 font-bold uppercase tracking-widest text-xs rounded-full hover:bg-gold-light transition-all"
            >
              Volver a la Maison
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black-deep pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Main Side: Form Steps */}
        <div className="flex-grow max-w-2xl">
          <Link href="/" className="inline-flex items-center gap-2 text-cream/40 hover:text-gold-base transition-colors text-[10px] uppercase tracking-[0.2em] font-bold mb-12">
            <ArrowLeft size={14} />
            Regresar
          </Link>

          <StepIndicator currentStep={step} />

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <h2 className="text-3xl font-display text-cream">Información de Envío</h2>
                  <p className="text-cream/40 text-sm">Ingresa los detalles donde recibirás tu fragancia.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Nombre Completo</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-light"
                      placeholder="Ej. Alexander McQueen"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Teléfono</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-light"
                      placeholder="+52 55..."
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2 relative">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Dirección Principal</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-none pl-6 pr-14 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-light"
                        placeholder="Calle, número, colonia..."
                      />
                      <button 
                        onClick={() => setMapOpen(true)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gold-base hover:text-gold-light transition-colors group"
                      >
                        <MapPin size={20} />
                        <span className="absolute bottom-full right-0 mb-2 bg-gold-base text-black text-[8px] uppercase font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          Abrir Mapa
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Ciudad</label>
                    <input 
                      type="text" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-light"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Código Postal</label>
                    <input 
                      type="text" 
                      value={formData.zip}
                      onChange={(e) => setFormData({...formData, zip: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-light"
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={handleNext}
                    className="w-full bg-gold-base text-black py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-3"
                  >
                    Siguiente: Método de Envío
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <h2 className="text-3xl font-display text-cream">Método de Envío</h2>
                  <p className="text-cream/40 text-sm">Selecciona la exclusividad de la entrega.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'standard', name: 'Envío Standard', desc: '4-7 días hábiles', price: 'Gratis' },
                    { id: 'express', name: 'Maison Express', desc: '1-2 días hábiles (Prioritario)', price: '$150.00' },
                  ].map((method) => (
                    <div 
                      key={method.id}
                      onClick={() => setFormData({...formData, shippingMethod: method.id})}
                      className={`p-6 border cursor-pointer transition-all flex items-center justify-between group ${
                        formData.shippingMethod === method.id 
                          ? 'border-gold-base bg-gold-base/5' 
                          : 'border-white/10 bg-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          formData.shippingMethod === method.id ? 'border-gold-base' : 'border-white/20'
                        }`}>
                          {formData.shippingMethod === method.id && <div className="w-2 h-2 bg-gold-base rounded-full" />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-cream uppercase tracking-widest">{method.name}</p>
                          <p className="text-xs text-cream/40">{method.desc}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gold-base">{method.price}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 pt-6">
                  <button 
                    onClick={handleBack}
                    className="flex-1 bg-white/5 text-cream py-5 uppercase tracking-[0.3em] text-[10px] font-bold border border-white/10 hover:bg-white/10 transition-all font-outfit"
                  >
                    Atrás
                  </button>
                  <button 
                    onClick={handleNext}
                    className="flex-[2] bg-gold-base text-black py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-3"
                  >
                    Siguiente: Pago
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <h2 className="text-3xl font-display text-cream">Pago Seguro</h2>
                  <p className="text-cream/40 text-sm">Tu transacción está protegida por encriptación de grado militar.</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ShieldCheck size={100} />
                  </div>
                  
                  <div className="space-y-2 relative z-10">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Número de Tarjeta</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all font-mono"
                        placeholder="0000 0000 0000 0000"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                        <div className="w-8 h-5 bg-white/10 rounded" />
                        <div className="w-8 h-5 bg-white/20 rounded" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 relative z-10">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">Expiración</label>
                      <input 
                        type="text" 
                        value={formData.cardExp}
                        onChange={(e) => setFormData({...formData, cardExp: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-bold">CVC</label>
                      <input 
                        type="password" 
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({...formData, cardCvc: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-none px-6 py-4 text-cream focus:outline-none focus:border-gold-base/50 transition-all"
                        placeholder="***"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <button 
                    onClick={handleBack}
                    className="flex-1 bg-white/5 text-cream py-5 uppercase tracking-[0.3em] text-[10px] font-bold border border-white/10 hover:bg-white/10 transition-all"
                  >
                    Atrás
                  </button>
                  <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-[2] bg-gold-base text-black py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Procesando...
                      </span>
                    ) : (
                      <>
                        Confirmar Pago de ${grandTotal.toLocaleString()}
                        <ShieldCheck size={14} />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar: Order Summary */}
        <aside className="w-full lg:w-[400px] space-y-8">
          <div className="bg-white/5 border border-white/10 p-10 space-y-8">
            <h3 className="text-xl font-display text-cream border-b border-white/10 pb-6">Resumen del Pedido</h3>
            
            <div className="space-y-6 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 group">
                  <div className="w-16 h-20 bg-black overflow-hidden relative border border-white/5">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>
                  <div className="flex-grow">
                    <p className="text-[10px] font-bold text-cream uppercase tracking-widest leading-tight">{item.name}</p>
                    <p className="text-[9px] text-cream/30 mt-1 uppercase tracking-tighter">Cantidad: {item.quantity}</p>
                    <p className="text-xs text-gold-base font-bold mt-2">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="flex justify-between text-xs">
                <span className="text-cream/40 uppercase tracking-widest">Subtotal</span>
                <span className="text-cream font-bold">${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-cream/40 uppercase tracking-widest">Envío</span>
                <span className="text-gold-base font-bold">{shipping === 0 ? 'Gratis' : `$${shipping.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between text-lg pt-4 border-t border-white/10">
                <span className="text-cream font-display">Total</span>
                <span className="text-gold-base font-bold text-2xl">${grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3 text-[9px] text-cream/30 uppercase tracking-[0.2em] justify-center">
              <ShieldCheck size={12} className="text-gold-dark" />
              Pago 100% Seguro & Encriptado
            </div>
          </div>

          {/* Luxury Accreditations */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 border border-white/10 flex flex-col items-center gap-2 text-center">
              <Package size={16} className="text-gold-base" />
              <p className="text-[8px] uppercase tracking-widest text-cream/40 font-bold">Empaque de Regalo Gratis</p>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 flex flex-col items-center gap-2 text-center">
              <Package size={16} className="text-gold-base" />
              <p className="text-[8px] uppercase tracking-widest text-cream/40 font-bold">Muestras de Cortesía</p>
            </div>
          </div>
        </aside>

      </div>

      <MapPicker 
        isOpen={mapOpen}
        onClose={() => setMapOpen(false)}
        onConfirm={(address) => setFormData({...formData, address})}
      />
    </div>
  );
}
