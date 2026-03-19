'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  products: any[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-32 px-6 lg:px-16 max-w-7xl mx-auto w-full bg-black-deep">
      <div className="flex flex-col items-center text-center mb-24">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gold-base text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
        >
          Curación de Temporada
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-fluid-h2 text-cream font-light"
        >
          Creaciones <em className="serif text-gold-light italic">Signature</em>
        </motion.h2>
        <p className="text-muted max-w-md font-light text-sm mt-6 italic serif">
          "Cada fragancia es una obra de arte capturada en cristal, seleccionada por nuestra maison para momentos inolvidables."
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 glass-dark border border-white/5 text-muted text-xs italic tracking-widest uppercase">
          No hay piezas disponibles en esta curación.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}

      <div className="text-center mt-24">
        <Link href="/catalog" className="btn-luxury group flex items-center gap-4 mx-auto w-fit">
          Explorar Toda la Colección
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-gold-base" />
        </Link>
      </div>
    </section>
  );
}

