"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

const featuredItems = [
  {
    id: 1,
    badge: "Más Vendido",
    title: "Nocturnal Ember",
    category: "Woody & Spicy",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
    icon: <Star size={14} />,
    description: "Una mezcla magistral de madera de oud y ámbar gris.",
    delay: 0.1
  },
  {
    id: 2,
    badge: "Edición Limitada",
    title: "Velvet Orchid",
    category: "Floral Luxury",
    image: "https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?auto=format&fit=crop&q=80&w=800",
    icon: <ShieldCheck size={14} />,
    description: "La pureza de la orquídea negra recolectada a mano.",
    delay: 0.3
  },
  {
    id: 3,
    badge: "Nuevo Lanzamiento",
    title: "Azure Breeze",
    category: "Fresh & Marine",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800",
    icon: <Zap size={14} />,
    description: "Inspirada en las mañanas cristalinas de la Riviera.",
    delay: 0.5
  }
];

export default function FeaturedMonth() {
  return (
    <section className="py-32 bg-black-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold-base text-[10px] font-black uppercase tracking-[0.4em] block mb-4"
            >
              Curación Exclusiva
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-fluid-h2 text-cream font-light"
            >
              Selección del <br />
              <em className="serif text-gold-light italic">Mes de Marzo</em>
            </motion.h2>
          </div>
          <Link href="/catalog" className="btn-luxury group flex items-center gap-4">
            Ver Todo el Catálogo
            <div className="w-8 h-[1px] bg-gold-base group-hover:w-12 transition-all" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: item.delay }}
              className="group relative"
            >
              {/* Image Container */}
              <div className="aspect-[4/5] overflow-hidden relative glass-dark mb-8 group-hover:gold-glow transition-all duration-700">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                
                {/* Badge Overlay */}
                <div className="absolute top-6 left-6 flex items-center gap-2 bg-black-deep/80 backdrop-blur-md px-3 py-1.5 border border-gold-base/20 rounded-sm">
                  <span className="text-gold-base">{item.icon}</span>
                  <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-cream">{item.badge}</span>
                </div>

                {/* Hover Reveal */}
                <div className="absolute inset-0 bg-black-deep/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-xs text-cream/80 italic serif mb-6 leading-relaxed">
                    "{item.description}"
                  </p>
                  <Link href={`/product/${item.id}`} className="w-full btn-luxury-gold py-3 text-[9px] text-center">
                    Ver Detalles Preciosos
                  </Link>
                </div>
              </div>

              {/* Info Area */}
              <div className="text-center">
                <span className="text-[8px] uppercase tracking-[0.3em] text-muted font-bold block mb-2">
                  {item.category}
                </span>
                <h3 className="text-2xl font-light text-cream group-hover:text-gold-base transition-colors duration-500">
                  {item.title}
                </h3>
                <div className="w-8 h-[1px] bg-gold-dark/30 mx-auto mt-4 group-hover:w-16 group-hover:bg-gold-base transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
