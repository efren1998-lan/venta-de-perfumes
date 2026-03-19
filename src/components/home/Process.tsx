'use client';

import { FadeInUp, StaggerContainer, MotionItem } from '@/components/motion';

const processSteps = [
  { step: '01', title: 'Selección de Ingredientes', desc: 'Viajamos al origen de cada ingrediente: rosas de Bulgaria, jazmín de Egipto, oud de Arabia. Solo lo más puro llega a nuestra maison.' },
  { step: '02', title: 'Maceración & Extracción', desc: 'Nuestros maestros olfativos dejan reposar los ingredientes durante semanas para extraer la esencia más pura mediante destilación al vapor.' },
  { step: '03', title: 'Composición Artesanal', desc: 'Cada fragancia es una partitura de notas de salida, corazón y fondo, compuesta a mano por nuestros perfumistas en Grasse.' },
  { step: '04', title: 'Envasado & Lacrado', desc: 'El frasco, diseñado en cristal de Murano, es sellado con cera lacrada y empaquetado en una caja de regalo de terciopelo negro.' },
];

export default function Process() {
  return (
    <section className="py-28 px-6 lg:px-16 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        <FadeInUp className="flex flex-col items-center text-center mb-20">
          <span className="label-eyebrow mb-5">Proceso Artesanal</span>
          <h2 className="text-4xl md:text-5xl font-light text-white">
            Del Campo al <em className="text-gradient-gold">Frasco</em>
          </h2>
          <div className="divider-gold mx-auto mt-5 mb-5" />
          <p className="text-gray-500 max-w-md font-light text-sm italic">
            Un proceso que puede llevar años, pero que garantiza la perfección absoluta.
          </p>
        </FadeInUp>

        <StaggerContainer 
          className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/[0.05]" 
          stagger={0.1}
        >
          {processSteps.map((s, i) => (
            <MotionItem 
              key={s.step} 
              className={`p-10 flex flex-col gap-5 ${i < 3 ? 'border-r-0 md:border-r border-white/[0.05]' : ''} border-b md:border-b-0 border-white/[0.05] group hover:bg-charcoal-900/40 transition-all duration-500`}
            >
              <div className="flex flex-col gap-4">
                <span className="text-5xl font-light text-gradient-gold opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                  {s.step}
                </span>
                <div className="w-8 h-px bg-gold-700/40 group-hover:w-16 transition-all duration-500" />
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-gold-400 transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed font-light">
                {s.desc}
              </p>
            </MotionItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
