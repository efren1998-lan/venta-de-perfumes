'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, Eye, Wind } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    imageUrl: string | null;
    category: {
      name: string;
    };
  };
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="group flex flex-col bg-black-card border border-white/5 relative overflow-hidden"
    >
      {/* Visual Header / Image Area */}
      <div className="aspect-[4/5] relative overflow-hidden">
        {/* Entrance Overlay */}
        <div className="absolute inset-0 bg-black-deep/20 z-10 pointer-events-none" />
        
        {product.imageUrl ? (
          <motion.img 
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700" 
          />
        ) : (
          <div className="w-full h-full bg-black-soft flex items-center justify-center text-muted text-[10px] uppercase font-bold tracking-widest">
            Maison Collection
          </div>
        )}

        {/* Art Deco Corner Accents */}
        <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none z-20">
          <div className="absolute top-4 right-4 w-px h-0 bg-gold-base/30 group-hover:h-8 transition-all duration-700 delay-100" />
          <div className="absolute top-4 right-4 h-px w-0 bg-gold-base/30 group-hover:w-8 transition-all duration-700" />
        </div>

        {/* Floating Actions Overlay */}
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-black-deep/40 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
          <Link 
            href={`/product/${product.slug}`}
            className="btn-luxury-gold flex items-center gap-3 scale-90 group-hover:scale-100 transition-transform duration-500"
          >
             <Eye size={12} /> Descubrir
          </Link>
          <button className="text-cream text-[9px] uppercase tracking-[0.3em] font-bold py-2 border-b border-gold-base/0 hover:border-gold-base transition-all">
            + Añadir Bolsa
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-6 left-6 z-20 space-y-2">
          <span className="block text-[8px] uppercase tracking-[0.2em] text-gold-base font-bold bg-black-deep/80 px-2 py-1 backdrop-blur-md border border-white/5">
            {product.category.name}
          </span>
        </div>

        {/* Olfactory Notes Micro-animation (Simulated) */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="text-gold-dark/40"
          >
            <Wind size={12} strokeWidth={1} />
          </motion.div>
          <div className="flex gap-1 overflow-hidden">
            {["Oriental", "Amber"].map((note, i) => (
              <motion.span 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-[7px] uppercase tracking-widest text-muted/60"
              >
                {note} {i === 0 ? "·" : ""}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Identity Area */}
      <div className="p-8 relative z-10 border-t border-white/5 text-center">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="text-xl font-light text-cream mb-2 group-hover:text-gold-base transition-colors duration-500">
            {product.name}
          </h3>
        </Link>
        <div className="flex flex-col items-center gap-1">
          <span className="text-gold-base font-bold text-sm tracking-widest">
            ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[8px] uppercase tracking-[0.2em] text-muted font-black opacity-40">
            Eau de Parfum · Masterpiece
          </span>
        </div>

        {/* Progress bar glow on hover */}
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold-dark via-gold-base to-gold-dark group-hover:w-full transition-all duration-1000" />
      </div>
    </motion.div>
  );
}

