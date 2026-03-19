'use client';

import { FadeInUp, StaggerContainer, MotionCardLink } from '@/components/motion';

interface CategoriesSectionProps {
  categories: any[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  if (categories.length === 0) return null;

  return (
    <section className="py-24 px-6 lg:px-16 bg-charcoal-900/30 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        <FadeInUp className="flex flex-col items-center text-center mb-14">
          <span className="label-eyebrow mb-5">Explora</span>
          <h2 className="text-4xl font-light text-white">
            Por <em className="text-gradient-gold">Familia Olfativa</em>
          </h2>
        </FadeInUp>
        
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" stagger={0.08}>
          {categories.map((c: any) => (
            <MotionCardLink 
              key={c.id} 
              href={`/catalog?category=${c.id}`} 
              className="group relative overflow-hidden border border-white/[0.06] p-8 flex flex-col items-center justify-center gap-4 min-h-[160px] hover:border-gold-700/30 hover:bg-charcoal-900/50 transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-0 h-px bg-gradient-to-r from-gold-700 to-transparent group-hover:w-full transition-all duration-700" />
              <div className="absolute bottom-0 right-0 w-0 h-px bg-gradient-to-l from-gold-700 to-transparent group-hover:w-full transition-all duration-700" />
              
              <div className="w-10 h-10 border border-gold-600/20 flex items-center justify-center rounded-full group-hover:scale-110 group-hover:border-gold-600/50 transition-all duration-500">
                <span className="text-gold-500 text-[10px] uppercase font-bold">{c.name.charAt(0)}</span>
              </div>
              
              <span className="text-white text-base font-semibold group-hover:text-gold-400 transition-colors">
                {c.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-gray-600 group-hover:text-gold-600 transition-colors">
                Explorar →
              </span>
            </MotionCardLink>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
