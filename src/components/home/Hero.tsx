'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const words = ["Seducción", "Elegancia", "Misterio", "Poder"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black-deep">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-bg.png"
          alt="L'Essence Luxury"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black-deep/40 via-black-deep/70 to-black-deep" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,169,110,0.1),transparent_70%)]" />
      </motion.div>

      {/* Floating Particles (UI Only Simulation) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: Math.random() * 0.5, 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%" 
            }}
            animate={{ 
              y: ["-5%", "5%"],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute w-1 h-1 bg-gold-base rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Art-Deco Borders */}
      <div className="absolute inset-10 md:inset-20 border border-gold-dark/10 pointer-events-none z-20 hidden md:block" />
      <div className="absolute top-16 left-16 w-16 h-16 border-t-2 border-l-2 border-gold-base/40 hidden lg:block z-20" />
      <div className="absolute top-16 right-16 w-16 h-16 border-t-2 border-r-2 border-gold-base/40 hidden lg:block z-20" />
      <div className="absolute bottom-16 left-16 w-16 h-16 border-b-2 border-l-2 border-gold-base/40 hidden lg:block z-20" />
      <div className="absolute bottom-16 right-16 w-16 h-16 border-b-2 border-r-2 border-gold-base/40 hidden lg:block z-20" />

      {/* Floating Badge */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-10 md:right-24 z-30 hidden sm:flex items-center gap-2 glass-dark px-4 py-2 border border-gold-base/20 rounded-full"
      >
        <Sparkles size={14} className="text-gold-base animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cream">✦ Envío gratis en México</span>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-30 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-10"
      >
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-gold-base text-[10px] font-black uppercase"
        >
          Maison L'Essence · Grasse 1924
        </motion.div>

        <div className="flex flex-col items-center max-w-4xl">
          <h1 className="text-fluid-h1 text-white font-light mb-4">
            La Esencia del<br />
            <span className="relative inline-block mt-2">
              <em className="text-gradient-gold not-italic font-bold">Lujo</em>
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.8, ease: "circOut" }}
                  className="absolute left-full ml-4 whitespace-nowrap text-gold-light italic font-serif flex items-center"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-muted text-sm md:text-lg font-light leading-relaxed max-w-xl mt-6 italic serif"
          >
            "Creamos fragancias que no solo se huelen, se sienten. Una firma invisible para quienes dejan una huella eterna."
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-4"
        >
          <Link href="/catalog" className="btn-luxury-gold fill-hover">
            Explorar Colección
          </Link>
          <Link href="/catalog?featured=true" className="btn-luxury flex items-center gap-3 group">
            Nuestros Favoritos
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-4"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-muted font-bold">Descubrir</span>
          <div className="w-px h-16 bg-gradient-to-b from-gold-base/50 to-transparent relative">
            <motion.div 
              animate={{ y: [0, 40, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-[-1.5px] w-1 h-3 bg-gold-base shadow-[0_0_10px_#c9a96e]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

