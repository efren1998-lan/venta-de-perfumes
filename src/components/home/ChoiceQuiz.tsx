"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, Flame, Sun, Moon, ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    question: "¿Qué ambiente prefieres?",
    options: [
      { id: "fresh", label: "Brisa Marina", icon: <Wind /> },
      { id: "intense", label: "Noche de Fuego", icon: <Flame /> },
    ]
  },
  {
    question: "¿Para qué momento del día?",
    options: [
      { id: "day", label: "Luz Solar", icon: <Sun /> },
      { id: "night", label: "Bajo la Luna", icon: <Moon /> },
    ]
  }
];

export default function ChoiceQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    const newAnswers = [...answers, id];
    setAnswers(newAnswers);
    
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (ans: string[]) => {
    // Basic logic simulation
    if (ans.includes("intense")) setResult("Nocturnal Ember");
    else setResult("Azure Breeze");
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section className="py-24 bg-black-soft border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gold-base text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
        >
          Encuentra tu Firma
        </motion.span>
        
        <div className="glass-dark p-12 relative overflow-hidden min-h-[400px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <h3 className="text-3xl font-light text-cream mb-12 serif italic">
                  {steps[step].question}
                </h3>
                
                <div className="flex flex-wrap justify-center gap-6">
                  {steps[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      className="group flex flex-col items-center gap-4 transition-all"
                    >
                      <div className="w-20 h-20 rounded-full border border-gold-dark/20 flex items-center justify-center text-muted group-hover:text-gold-base group-hover:border-gold-base group-hover:gold-glow transition-all duration-500">
                        {opt.icon}
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-muted group-hover:text-cream transition-colors">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full text-center"
              >
                <h3 className="text-xl text-gold-base uppercase tracking-widest font-black mb-4">Recomendación Maison</h3>
                <h2 className="text-5xl font-light text-cream mb-8">{result}</h2>
                <div className="flex gap-4 justify-center">
                  <button onClick={reset} className="btn-luxury flex items-center gap-3">
                    <RotateCcw size={14} /> Reintentar
                  </button>
                  <Link href="/catalog" className="btn-luxury-gold flex items-center gap-3">
                    Comprar Ahora <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
