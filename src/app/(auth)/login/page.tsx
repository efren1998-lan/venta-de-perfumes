"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import { Eye, EyeOff, Flower2 as FlowerLotus, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore(state => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); 
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Credenciales inválidas');
      login(data.user, data.token);
      router.push('/catalog');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const highlights = [
    { num: '100+', label: 'Fragancias únicas' },
    { num: '50K+', label: 'Clientes en el mundo' },
    { num: '1924', label: 'Años de tradición' },
  ];

  return (
    <div className="min-h-screen flex bg-black-deep">
      {/* ───── LEFT: Decorative brand panel ───── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden flex-col">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-bg.png"
            alt="L'Essence Luxury"
            className="w-full h-full object-cover grayscale-[20%] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black-deep/90 via-black-deep/40 to-black-deep/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,169,110,0.1),transparent_70%)]" />
        </motion.div>

        <div className="relative z-10 flex flex-col justify-between h-full p-16">
          {/* Top — Brand */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full border border-gold-base/20 flex items-center justify-center bg-black-deep/50 backdrop-blur-md group-hover:border-gold-base/50 transition-all duration-500">
              <FlowerLotus size={20} strokeWidth={1.5} className="text-gold-base" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.4em] text-gradient-gold uppercase leading-none">L'ESSENCE</span>
              <span className="text-[8px] text-muted uppercase tracking-[0.2em] mt-1">Maison de Haute Parfumerie</span>
            </div>
          </Link>

          {/* Center content */}
          <div className="flex flex-col gap-10 max-w-md">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex items-center gap-4"
            >
              <div className="h-px w-12 bg-gold-base/40" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-base italic">Depuis 1924 · Grasse</span>
            </motion.div>

            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-fluid-h2 font-light text-cream leading-[1.1]"
            >
              El lujo es una<br />
              <em className="serif italic text-gold-light">cuestión de actitud</em>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-muted text-sm font-light leading-relaxed max-w-sm"
            >
              Accede a tu cuenta exclusiva y descubre aromas creados para quienes saben apreciar lo extraordinario en cada detalle.
            </motion.p>

            {/* Metrics */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="grid grid-cols-3 gap-8 py-8 border-y border-white/5"
            >
              {highlights.map(h => (
                <div key={h.label} className="flex flex-col gap-1">
                  <span className="text-2xl font-light text-cream">{h.num}</span>
                  <span className="text-[8px] text-muted uppercase tracking-[0.2em] font-bold leading-tight">{h.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Quote/Testimonial */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="glass-dark p-6 border-l-2 border-gold-base/30"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" className="text-gold-base" />)}
              </div>
              <p className="text-muted text-xs font-light italic leading-relaxed mb-4">
                "L'Essence es sinónimo de sofisticación. Desde el primer spray entiendes que no es un perfume ordinario."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-dark/20 flex items-center justify-center text-[10px] text-gold-base font-bold">VR</div>
                <div>
                  <p className="text-cream text-[10px] font-bold uppercase tracking-widest leading-none">Valentina R.</p>
                  <p className="text-muted text-[8px] uppercase tracking-widest mt-1">Embajadora L'Essence</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom */}
          <div className="flex items-center gap-4 text-muted opacity-50">
            <ShieldCheck size={14} strokeWidth={1.5} />
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Autenticidad Garantizada · Grasse, France</span>
          </div>
        </div>

        <div className="absolute top-10 right-10 w-24 h-24 border-t border-r border-white/5 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-24 h-24 border-b border-l border-white/5 pointer-events-none" />
      </div>

      {/* ───── RIGHT: Form panel ───── */}
      <div className="w-full lg:w-[500px] xl:w-[550px] bg-black-deep flex flex-col justify-center px-8 sm:px-16 py-20 relative border-l border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(201,169,110,0.05),transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-sm mx-auto">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden flex items-center gap-3 mb-16">
            <FlowerLotus size={24} strokeWidth={1.5} className="text-gold-base" />
            <span className="text-lg font-bold tracking-[0.4em] text-gradient-gold uppercase">L'ESSENCE</span>
          </Link>

          <header className="mb-12">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-base mb-4 block italic"
            >
              Ma chambre privée
            </motion.span>
            <h1 className="text-4xl font-light text-cream mb-4">Iniciar <em className="serif italic text-gold-light">Sesión</em></h1>
            <p className="text-muted text-sm font-light">Bienvenido de vuelta a la experiencia olfativa más exclusiva del mundo.</p>
          </header>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-error/10 border border-error/30 text-error px-5 py-4 text-xs mb-8 flex items-center gap-3 backdrop-blur-md"
            >
              <div className="w-5 h-5 rounded-full bg-error/20 flex items-center justify-center text-[10px] font-bold">!</div>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.3em] font-black text-muted/60 ml-1">Correo Electrónico</label>
              <div className="relative group">
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  className="w-full bg-transparent border-b border-white/10 py-4 text-sm text-cream focus:outline-none focus:border-gold-base transition-all duration-500 placeholder:text-muted/30" 
                  placeholder="elisa@domain.com" 
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold-base group-focus-within:w-full transition-all duration-700" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.3em] font-black text-muted/60 ml-1">Contraseña</label>
              <div className="relative group">
                <input 
                  type={showPass ? 'text' : 'password'} 
                  required 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  className="w-full bg-transparent border-b border-white/10 py-4 text-sm text-cream focus:outline-none focus:border-gold-base transition-all duration-500 pr-12 placeholder:text-muted/30" 
                  placeholder="••••••••••••" 
                />
                <button 
                  type="button" 
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-muted/40 hover:text-gold-base transition-colors" 
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
                </button>
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold-base group-focus-within:w-full transition-all duration-700" />
              </div>
              <div className="flex justify-end">
                <button type="button" className="text-[9px] uppercase tracking-[0.2em] text-muted/60 hover:text-gold-base transition-colors font-bold">¿Olvidó su contraseña?</button>
              </div>
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={loading} 
                className="btn-luxury-gold w-full group flex items-center justify-center gap-4 py-5 disabled:opacity-40"
              >
                {loading ? 'Verificando Identidad...' : 'Iniciar Sesión'}
                {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />}
              </button>
            </div>
          </form>

          <div className="mt-12 text-center flex flex-col items-center gap-6">
            <p className="text-xs text-muted/60 font-light">
              ¿Aún no tiene una cuenta?{' '}
              <Link href="/register" className="text-gold-base font-bold underline underline-offset-8 hover:text-gold-light transition-colors">Crear acceso exclusivo</Link>
            </p>
            
            <div className="flex flex-col items-center gap-4 mt-8 border-t border-white/5 pt-10 w-full">
              <p className="text-[9px] uppercase tracking-[0.4em] text-muted/40 font-black">Maison L'Essence · Grasse · France</p>
              <div className="flex gap-4 grayscale opacity-30">
                <div className="h-6 w-px bg-white/20" />
                <div className="h-6 w-px bg-white/20" />
                <div className="h-6 w-px bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
