'use client';

import Link from 'next/link';
import { FadeInLeft, FadeInRight } from '@/components/motion';

export default function BrandStory() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.04]">
      <div className="absolute inset-0 bg-radial-gold-lg pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">
        {/* Image half */}
        <FadeInLeft className="relative overflow-hidden min-h-[500px] md:min-h-[620px]">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=85"
            alt="Nuestra historia"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal-950/80" />
          {/* Floating badge */}
          <div className="absolute bottom-10 left-10 glass p-5 max-w-[200px] animate-float z-10">
            <p className="text-[9px] uppercase tracking-widest text-gold-500 mb-1">Reconocimiento</p>
            <p className="text-white text-sm font-semibold">Mejor Maison 2024</p>
            <p className="text-gray-400 text-xs mt-1">FiFi Awards · Grasse</p>
          </div>
        </FadeInLeft>

        {/* Text half */}
        <FadeInRight className="bg-charcoal-900/40 px-10 md:px-16 py-20 flex flex-col justify-center gap-7">
          <span className="label-eyebrow">Nuestra Historia</span>
          <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
            Artisanía <em className="text-gradient-gold">en Cada Gota</em>
          </h2>
          <div className="divider-gold" />
          <div className="space-y-4">
            <p className="text-gray-400 font-light leading-relaxed text-sm">
              Fundada en Grasse, la capital mundial del perfume, L'Essence reúne siglos de tradición olfativa con la innovación del siglo XXI. Nuestros maestros perfumistas estudian en los mejores institutos del mundo antes de unirse a nuestra maison.
            </p>
            <p className="text-gray-500 font-light leading-relaxed text-sm">
              Seleccionamos a mano cada ingrediente: jazmín de Egipto, rosa de Bulgaria, oud de Arabia y bergamota de Calabria. El resultado son aromas que trascienden el tiempo.
            </p>
          </div>
          
          <div className="flex gap-8 pt-6 border-t border-white/5 mt-2">
            <div>
              <p className="text-2xl font-semibold text-gradient-gold">1924</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Fundación</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-gradient-gold">47</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Perfumistas</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-gradient-gold">18</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Países</p>
            </div>
          </div>
          
          <Link 
            href="/about" 
            className="inline-flex items-center gap-3 text-gold-500 hover:text-gold-400 text-[10px] uppercase tracking-widest font-semibold transition-colors group w-fit mt-4"
          >
            Conoce nuestra historia completa
            <div className="h-px w-6 bg-gold-600 group-hover:w-14 transition-all duration-400" />
          </Link>
        </FadeInRight>
      </div>
    </section>
  );
}
