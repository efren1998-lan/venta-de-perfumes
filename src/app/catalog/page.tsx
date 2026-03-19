import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const revalidate = 60;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams;
  const categories = await prisma.category.findMany();

  const where = category ? { categoryId: category } : {};
  const products = await prisma.product.findMany({
    where,
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  });

  const selectedCategory = categories.find((c: any) => c.id === category);

  return (
    <div className="min-h-screen">
      {/* Catalog Header */}
      <div className="relative py-28 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490810194309-344b3661ba39?auto=format&fit=crop&q=80&w=1600"
            alt="Collection header"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/50 to-charcoal-950" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] mb-4 block">Maison L'Essence</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {selectedCategory ? selectedCategory.name : 'La Colección'}
          </h1>
          <div className="divider-gold mx-auto mt-3 mb-5" />
          <p className="text-gray-400 max-w-xl mx-auto font-light text-sm">
            Explora nuestra curada selección de fragancias de autor, cada una contando su propia historia única.
          </p>
        </div>
      </div>

      <div className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12">

          {/* Sidebar */}
          <aside className="w-full md:w-56 shrink-0">
            <div className="sticky top-28">
              <h3 className="text-[10px] uppercase tracking-[0.25em] text-gray-500 mb-6 font-medium">Categorías</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/catalog"
                    className={`flex items-center gap-3 py-2 text-sm transition-colors group ${!category ? 'text-gold-400' : 'text-gray-500 hover:text-white'}`}
                  >
                    <div className={`h-px transition-all ${!category ? 'w-6 bg-gold-500' : 'w-2 bg-white/20 group-hover:w-4 group-hover:bg-white/40'}`} />
                    Todos los Perfumes
                  </Link>
                </li>
                {categories.map((cat: any) => (
                  <li key={cat.id}>
                    <Link
                      href={`/catalog?category=${cat.id}`}
                      className={`flex items-center gap-3 py-2 text-sm transition-colors group ${category === cat.id ? 'text-gold-400' : 'text-gray-500 hover:text-white'}`}
                    >
                      <div className={`h-px transition-all ${category === cat.id ? 'w-6 bg-gold-500' : 'w-2 bg-white/20 group-hover:w-4 group-hover:bg-white/40'}`} />
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-10 pt-8 border-t border-white/5">
                <p className="text-[10px] text-gray-600 uppercase tracking-widest">{products.length} fragancias</p>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {products.length === 0 ? (
              <div className="text-center py-24 glass rounded-sm">
                <h3 className="text-xl font-semibold text-white mb-2">No se encontraron fragancias</h3>
                <p className="text-gray-500 text-sm">Prueba con otra categoría.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product: any) => (
                  <Link href={`/product/${product.slug}`} key={product.id} className="group flex flex-col glass-card rounded-sm overflow-hidden">
                    {/* Image */}
                    <div className="aspect-[4/5] relative overflow-hidden bg-charcoal-900">
                      <div className="product-image-overlay z-10" />
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-700 text-xs">Sin Imagen</div>
                      )}
                      <div className="absolute top-3 left-3 z-20 bg-charcoal-950/70 backdrop-blur-sm border border-white/5 px-2 py-1 rounded-sm">
                        <span className="text-[9px] uppercase tracking-widest text-gold-400">{product.category.name}</span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5 flex flex-col gap-1 flex-grow">
                      <h3 className="font-semibold text-white group-hover:text-gold-400 transition-colors text-lg leading-snug">{product.name}</h3>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2 font-light">{product.description?.split('\n')[0]}</p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <span className="text-gold-500 font-medium text-sm">${product.price.toFixed(2)}</span>
                        <span className="text-[10px] uppercase tracking-[0.15em] border border-white/10 group-hover:border-gold-600/40 group-hover:text-gold-500 px-3 py-1 text-gray-400 transition-colors rounded-sm">
                          Ver más
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
