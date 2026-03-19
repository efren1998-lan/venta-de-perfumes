'use client';

import { ScaleIn } from '@/components/motion';

export default function Newsletter() {
  return (
    <ScaleIn>
      <section className="py-24 px-6 relative overflow-hidden border-t border-white/[0.04]">
        <div className="absolute inset-0 bg-radial-gold pointer-events-none" />
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold-700/5 rounded-full pointer-events-none animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-gold-700/5 rounded-full pointer-events-none" />
        
        <div className="max-w-lg mx-auto text-center relative z-10">
          <span className="label-eyebrow mb-6 inline-flex">Acceso Exclusivo</span>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4 leading-tight">
            Únete a la <em className="text-gradient-gold">Maison</em>
          </h2>
          <p className="text-gray-500 font-light mb-10 text-sm leading-relaxed">
            Recibe acceso anticipado a fragancias de edición limitada, invitaciones privadas y contenido exclusivo de nuestros maestros perfumistas.
          </p>
          
          <form className="flex gap-0 border border-white/10 hover:border-gold-700/30 transition-all duration-500 focus-within:border-gold-600 focus-within:ring-1 focus-within:ring-gold-600/20">
            <input
              type="email"
              placeholder="tu@correo.com"
              className="flex-1 bg-transparent px-5 py-4 text-sm text-white placeholder:text-gray-600 focus:outline-none"
              required
            />
            <button 
              type="submit"
              className="btn-gold rounded-none px-8 text-[10px] whitespace-nowrap"
            >
              Ingresar
            </button>
          </form>
          
          <p className="text-gray-600 text-[10px] mt-5 uppercase tracking-[0.2em] font-medium">
            Sin spam. Cancelación inmediata.
          </p>
        </div>
      </section>
    </ScaleIn>
  );
}
