"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-32 bg-black-deep pt-24 pb-12 border-t border-white/5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          {/* Left Column: The Atelier (Newsletter) */}
          <div className="lg:col-span-4 max-w-sm">
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h3 className="text-2xl font-light text-cream mb-4 italic serif">Únete al Atelier</h3>
              <p className="text-muted text-xs font-light leading-relaxed mb-8 uppercase tracking-widest">
                Recibe invitaciones exclusivas a lanzamientos de edición limitada y eventos privados de la maison.
              </p>
              
              <div className="space-y-4">
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="TU CORREO ELECTRÓNICO" 
                    className="w-full bg-transparent border-b border-white/10 py-3 text-[10px] tracking-[0.2em] focus:outline-none focus:border-gold-base transition-all uppercase placeholder:text-muted/40"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-gold-base group-hover:w-full transition-all duration-700" />
                </div>
                <button className="btn-luxury w-full group flex items-center justify-center gap-3">
                  Suscripción Privada
                  <div className="w-6 h-[1px] bg-gold-base group-hover:w-10 transition-all" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Center Area: Navigation Grid */}
          <div className="lg:col-span-1" /> {/* Spacer */}
          
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-center md:text-left">
            <div>
              <h4 className="text-[10px] uppercase font-black tracking-[0.4em] text-gold-base mb-8 italic">Colecciones</h4>
              <ul className="space-y-4">
                {['Signature', 'Atelier Nocturne', 'L\'Essentiel', 'Gift Sets'].map(item => (
                  <li key={item}>
                    <Link href="/catalog" className="text-[10px] uppercase tracking-[0.2em] text-muted hover:text-gold-light transition-all duration-500 font-bold block">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase font-black tracking-[0.4em] text-gold-base mb-8 italic">Maison</h4>
              <ul className="space-y-4">
                {['Historia', 'Atelier Grasse', 'Sostenibilidad', 'Contacto'].map(item => (
                  <li key={item}>
                    <Link href="/about" className="text-[10px] uppercase tracking-[0.2em] text-muted hover:text-gold-light transition-all duration-500 font-bold block">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Information & Boutique */}
          <div className="lg:col-span-3 text-right">
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-gradient-gold tracking-[0.3em] mb-4 uppercase">L'ESSENCE</h3>
              <p className="text-[8px] tracking-[0.5em] text-muted uppercase font-black mb-8 italic">Grasse · Provence · France</p>
              
              <div className="space-y-6 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                <p>ambassador@lessence.com</p>
                <p className="italic serif text-cream text-[11px] normal-case">15 Place des Aires, 06130 Grasse</p>
              </div>
              
              <div className="flex justify-end gap-6 mt-10">
                {['IG', 'FB', 'YT'].map(social => (
                  <a key={social} href="#" className="text-[9px] font-black text-muted hover:text-gold-base transition-colors border-b border-gold-base/0 hover:border-gold-base pb-1">
                    {social}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Credits & Accreditation */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <span className="text-[10px] font-black tracking-widest text-cream flex items-center gap-2 border border-white/20 px-3 py-1">
              <span className="text-gold-base">✦</span> CRUELTY FREE
            </span>
            <span className="text-[10px] font-black tracking-widest text-cream flex items-center gap-2 border border-white/20 px-3 py-1">
              <span className="text-gold-base">✦</span> ECO-CERT
            </span>
            <span className="text-[10px] font-black tracking-widest text-cream flex items-center gap-2 border border-white/20 px-3 py-1">
              <span className="text-gold-base">✦</span> HANDCRAFTED
            </span>
          </div>
          
          <div className="text-[9px] text-muted/50 uppercase tracking-[0.3em] font-bold text-right">
            <p>&copy; {new Date().getFullYear()} MAISON L'ESSENCE · LA PARFUMERIE DE LUXE</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
