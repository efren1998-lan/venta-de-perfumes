'use client';

import { FadeInUp, StaggerContainer, MotionItem } from '@/components/motion';

const testimonials = [
  { name: 'Valentina R.', city: 'Ciudad de México', text: 'L\'Essence me transporta a otro mundo. El Oud Noir es sin duda el perfume más sofisticado que he tenido en mi vida.', stars: 5 },
  { name: 'Ignacio M.', city: 'Madrid', text: 'La calidad de los ingredientes se siente desde el primer spray. El packaging es tan lujoso que ya es un regalo en sí mismo.', stars: 5 },
  { name: 'Camille D.', city: 'Paris', text: 'Je suis absolument conquise. La Rose de Minuit dure toute la journée con una sofisticación rara en un perfume.', stars: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-28 px-6 lg:px-16 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="flex flex-col items-center text-center mb-16">
          <span className="label-eyebrow mb-5">Testimonios</span>
          <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
            Lo que Dicen <em className="text-gradient-gold">Nuestros Clientes</em>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" stagger={0.12}>
          {testimonials.map((t) => (
            <MotionItem key={t.name} className="glass-card p-10 flex flex-col gap-6 relative group">
              {/* Decorative quote mark */}
              <div className="absolute top-6 right-8 text-gold-500/10 text-6xl font-serif select-none group-hover:text-gold-500/20 transition-colors duration-500">
                &rdquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 fill-gold-500" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-400 text-sm font-light leading-relaxed italic relative z-10">
                "{t.text}"
              </p>
              
              <div className="mt-auto border-t border-white/5 pt-6 flex flex-col gap-1">
                <p className="text-white text-sm font-semibold tracking-wide">{t.name}</p>
                <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">{t.city}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
