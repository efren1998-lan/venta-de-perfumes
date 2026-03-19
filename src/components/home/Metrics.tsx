'use client';

import { StaggerContainer, MotionItem } from '@/components/motion';

const metrics = [
  { num: '100+', label: 'Fragancias únicas' },
  { num: '50K+', label: 'Clientes en el mundo' },
  { num: '1924', label: 'Años de tradición' },
  { num: '95%',  label: 'Ingredientes naturales' },
];

export default function Metrics() {
  return (
    <section className="py-10 border-y border-white/[0.05] bg-charcoal-950 overflow-hidden">
      <StaggerContainer
        className="max-w-4xl mx-auto px-6 flex flex-wrap justify-around gap-8 md:divide-x md:divide-white/[0.06]"
        stagger={0.1}
      >
        {metrics.map((s) => (
          <MotionItem key={s.label} className="flex flex-col items-center px-6 gap-0.5">
            <span className="text-2xl md:text-3xl font-semibold text-gradient-gold">{s.num}</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{s.label}</span>
          </MotionItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
