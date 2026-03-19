"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import { Eye, EyeOff, Flower2 as FlowerLotus, CheckCircle2, ArrowRight, Wind } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const [name, setName] = useState('');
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
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al registrarse');
      login(data.user, data.token);
      router.push('/catalog');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const perks = [
    { title: 'Ediciones Limitadas', desc: 'Acceso anticipado a lanzamientos exclusivos del atelier.' },
    { title: 'Curation d\'Elite', desc: 'Muestras gratuitas de nuestras fragancias más raras.' },
    { title: 'Soirées Privées', desc: 'Invitaciones a eventos y catas olfativas exclusivas.' },
    { title: 'Service Prioritaire', desc: 'Envío prioritario sin costo en todas sus adquisiciones.' },
  ];

  return (
    <div className="min-h-screen flex bg-black-deep">
      {/* ───── LEFT: Form panel ───── */}
      <div className="w-full lg:w-[500px] xl:w-[550px] bg-black-deep flex flex-col justify-center px-8 sm:px-16 py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,110,0.05),transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-sm mx-auto">
          {/* Brand/Logo */}
          <Link href="/" className="flex items-center gap-3 mb-16 group">
            <div className="w-10 h-10 rounded-full border border-gold-base/20 flex items-center justify-center bg-black-deep/50 backdrop-blur-md group-hover:border-gold-base/50 transition-all duration-500">
              <FlowerLotus size={20} strokeWidth={1.5} className="text-gold-base" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.4em] text-gradient-gold uppercase leading-none">L'ESSENCE</span>
              <span className="text-[8px] text-muted uppercase tracking-[0.2em] mt-1">Maison de Haute Parfumerie</span>
            </div>
          </Link>

          <header className="mb-12">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-base mb-4 block italic"
            >
              Rejoindre la Maison
            </motion.span>
            <h1 className="text-4xl font-light text-cream mb-4">Crear <em className="serif italic text-gold-light">Compte</em></h1>
            <p className="text-muted text-sm font-light">Únete a la comunidad de conocedores más exclusiva de la alta perfumería.</p>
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
              <label className="text-[10px] uppercase tracking-[0.3em] font-black text-muted/60 ml-1">Nombre Completo</label>
              <div className="relative group">
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  className="w-full bg-transparent border-b border-white/10 py-4 text-sm text-cream focus:outline-none focus:border-gold-base transition-all duration-500 placeholder:text-muted/30" 
                  placeholder="Señor / Señora..." 
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold-base group-focus-within:w-full transition-all duration-700" />
              </div>
            </div>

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
                  minLength={8}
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
              <div className="mt-4 flex gap-1 px-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`h-0.5 flex-1 rounded-full transition-all duration-500 ${password.length >= (i+1) * 2 ? 'bg-gold-base shadow-[0_0_10px_rgba(201,169,110,0.5)]' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>

            <div className="pt-6">
                <button 
                type="submit" 
                disabled={loading} 
                className="btn-luxury-gold w-full group flex items-center justify-center gap-4 py-5 disabled:opacity-40"
              >
                {loading ? 'Creando Acceso...' : 'Suscripción Gratuita'}
                {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />}
              </button>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="text-xs text-muted/60 font-light">
              ¿Ya tiene una cuenta?{' '}
              <Link href="/login" className="text-gold-base font-bold underline underline-offset-8 hover:text-gold-light transition-colors">Se connecter</Link>
            </p>
          </div>
        </div>
      </div>

      {/* ───── RIGHT: Perks panel ───── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden flex-col">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src="/images/register-bg.png"
            alt="L'Essence Grasse Fields"
            className="w-full h-full object-cover grayscale-[10%] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black-deep/90 via-black-deep/40 to-black-deep/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(201,169,110,0.1),transparent_70%)]" />
        </motion.div>

        <div className="relative z-10 flex flex-col justify-center h-full p-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10 bg-gold-base" />
              <Wind size={18} className="text-gold-base" strokeWidth={1} />
              <span className="text-[10px] uppercase tracking-[0.5em] font-black text-gold-base italic">Avantages de la Maison</span>
            </div>
            
            <h2 className="text-5xl font-light text-cream leading-[1.1] mb-12">
              Todo lo que <em className="serif italic text-gold-light">incluye</em><br />su membresía
            </h2>

            <div className="grid grid-cols-1 gap-10">
              {perks.map((perk, i) => (
                <motion.div 
                  key={perk.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className="mt-1 w-12 h-12 rounded-full border border-gold-base/20 flex items-center justify-center bg-black-deep/40 backdrop-blur-md group-hover:border-gold-base transition-all duration-500 shrink-0">
                    <CheckCircle2 size={18} className="text-gold-base" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-[0.3em] font-black text-cream mb-2 group-hover:text-gold-base transition-colors">{perk.title}</h4>
                    <p className="text-muted text-xs font-light leading-relaxed max-w-sm">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-20 glass-dark p-8 border-l-2 border-gold-base/30 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <FlowerLotus size={80} strokeWidth={1} />
              </div>
              <p className="text-muted text-xs font-light italic leading-relaxed mb-6 relative z-10">
                "Ser miembro de L'Essence es como tener un perfumista personal a su disposición en Grasse. Una experiencia sin igual para cualquier conocedor."
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gold-dark/20 flex items-center justify-center text-[10px] text-gold-base font-bold">AL</div>
                <div>
                  <p className="text-cream text-[10px] font-bold uppercase tracking-widest leading-none">Ana L.</p>
                  <p className="text-muted text-[8px] uppercase tracking-widest mt-1">Connaisseur de Grasse</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute top-10 left-10 w-24 h-24 border-t border-l border-white/5 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border-b border-r border-white/5 pointer-events-none" />
      </div>
    </div>
  );
}
