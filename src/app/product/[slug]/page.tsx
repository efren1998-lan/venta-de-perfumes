import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import AddToCartButton from './AddToCartButton';
import ProductCarousel from "./ProductCarousel";
import Link from 'next/link';
import { FadeInLeft, FadeInRight, FadeInUp } from '@/components/motion';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true }
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, NOT: { id: product.id } },
    take: 3,
    include: { category: true },
  });

  return (
    <div className="min-h-screen pt-24">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-600">
        <Link href="/" className="hover:text-gold-500 transition-colors">Inicio</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-gold-500 transition-colors">Colección</Link>
        <span>/</span>
        <span className="text-gray-400">{product.name}</span>
      </div>

      {/* Main Product */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-white/[0.05]">

          {/* Image */}
          <FadeInLeft className="relative overflow-hidden bg-charcoal-900 min-h-[520px]">
            <ProductCarousel imageUrl={product.imageUrl} alt={product.name} />
            {/* Tag */}
            <div className="absolute top-5 left-5 z-20 bg-charcoal-950/80 text-[8px] uppercase tracking-[0.2em] text-gold-500 px-3 py-1.5">
              {product.category.name}
            </div>
            {/* Stock badge */}
            {product.stock <= 5 && product.stock > 0 && (
              <div className="absolute top-5 right-5 z-20 bg-gold-700/90 text-[8px] uppercase tracking-[0.15em] text-white px-3 py-1.5">
                Últimas {product.stock} unidades
              </div>
            )}
          </FadeInLeft>

          {/* Details */}
          <FadeInRight className="p-10 md:p-14 flex flex-col gap-6 border-l border-white/[0.05]">
            <div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gold-600">{product.category.name}</span>
              <h1 className="text-4xl md:text-5xl font-light text-white mt-2 leading-tight">{product.name}</h1>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-3xl text-gold-400 font-light">${product.price.toFixed(2)}</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-gray-600">Eau de Parfum · 50ml</span>
            </div>

            <div className="divider-muted" />

            {/* Description */}
            <div className="space-y-3 text-gray-400 font-light text-sm leading-relaxed">
              {product.description.split('\n').map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Scent notes visual */}
            <div className="border border-white/[0.06] p-5 bg-charcoal-900/30">
              <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600 mb-4">Pirámide Olfativa</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: 'Salida', notes: ['Bergamota', 'Limón'] },
                  { label: 'Corazón', notes: ['Rosa', 'Jazmín'] },
                  { label: 'Fondo', notes: ['Oud', 'Ámbar'] },
                ].map((n) => (
                  <div key={n.label} className="flex flex-col gap-2">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gold-600">{n.label}</span>
                    {n.notes.map(note => (
                      <span key={note} className="text-[11px] text-gray-400">{note}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-400' : 'bg-red-500'}`} />
              <span className={`text-[10px] uppercase tracking-widest ${product.stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {product.stock > 0 ? 'Disponible · Envío inmediato' : 'Agotado Temporalmente'}
              </span>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <AddToCartButton product={{ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl || undefined }} disabled={product.stock === 0} />
            </div>

            {/* Trust icons */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/[0.05] pt-6 mt-2">
              {[
                { icon: '✦', label: 'Envío Gratuito', sub: 'En compras +$150' },
                { icon: '✦', label: 'Autenticidad', sub: 'Garantía L\'Essence' },
                { icon: '✦', label: 'Devolución', sub: '30 días sin preguntas' },
              ].map((t) => (
                <div key={t.label} className="text-center">
                  <span className="text-gold-600 text-xs">{t.icon}</span>
                  <p className="text-white text-[10px] font-semibold mt-1">{t.label}</p>
                  <p className="text-gray-600 text-[9px] mt-0.5">{t.sub}</p>
                </div>
              ))}
            </div>
          </FadeInRight>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <FadeInUp className="flex flex-col items-center text-center mb-12">
              <span className="label-eyebrow mb-4">También te puede interesar</span>
              <h2 className="text-3xl font-light text-white">Fragancias <em className="text-gradient-gold">Relacionadas</em></h2>
            </FadeInUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.04]">
              {related.map((r: any) => (
                <Link key={r.id} href={`/product/${r.slug}`} className="group bg-charcoal-950 hover:bg-charcoal-900 transition-colors duration-500">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <div className="product-overlay z-10" />
                    {r.imageUrl
                      ? <img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      : <div className="w-full h-full bg-charcoal-900 flex items-center justify-center text-gray-700 text-xs">Sin Imagen</div>
                    }
                  </div>
                  <div className="p-5 border-t border-white/[0.05]">
                    <h3 className="text-base font-semibold text-white group-hover:text-gold-400 transition-colors">{r.name}</h3>
                    <span className="text-gold-500 text-sm">${r.price.toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
