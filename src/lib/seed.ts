import { prisma } from '@/lib/prisma';

export async function seedDatabaseIfNeeded() {
  try {
    const count = await prisma.category.count();
    if (count > 0) return; // Already seeded

    console.log("Seeding database with initial perfumes in Spanish...");

    const catParaElla = await prisma.category.create({
      data: { name: 'Para Ella', slug: 'para-ella' }
    });

    const catParaEl = await prisma.category.create({
      data: { name: 'Para Él', slug: 'para-el' }
    });

    const catUnisex = await prisma.category.create({
      data: { name: 'Unisex', slug: 'unisex' }
    });

    await prisma.product.createMany({
      data: [
        {
          name: 'Nuit Étoilée (Noche Estrellada)',
          slug: 'nuit-etoilee',
          description: 'Una mezcla cautivadora de jazmín de medianoche y vainilla oscura.\nPerfecta para veladas elegantes y dejar una impresión duradera.',
          price: 185.00,
          stock: 50,
          imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80',
          categoryId: catParaElla.id,
          isFeatured: true
        },
        {
          name: 'Bois Sombre (Bosque Oscuro)',
          slug: 'bois-sombre',
          description: 'Sándalo profundo que se encuentra con pimienta negra especiada y ámbar.\nUna fragancia masculina que domina la habitación.',
          price: 210.00,
          stock: 30,
          imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80',
          categoryId: catParaEl.id,
          isFeatured: true
        },
        {
          name: 'Lumière Dorée (Luz Dorada)',
          slug: 'lumiere-doree',
          description: 'Cítricos bañados por el sol entrelazados con suave almizcle blanco.\nUna fragancia radiante y estimulante para cualquier ocasión.',
          price: 160.00,
          stock: 100,
          imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80',
          categoryId: catUnisex.id,
          isFeatured: true
        },
        {
          name: 'Oud Suprême',
          slug: 'oud-supreme',
          description: 'La madera de agar más rara mezclada con rosa turca.\nUna obra maestra opulenta de la perfumería moderna.',
          price: 350.00,
          stock: 15,
          imageUrl: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80',
          categoryId: catUnisex.id,
          isFeatured: true
        },
        {
          name: 'Fleur de Cristal',
          slug: 'fleur-de-cristal',
          description: 'Lirio de los valles, peonía blanca y un toque de rocío matutino.\nDelicada, fresca e inocente.',
          price: 145.00,
          stock: 45,
          imageUrl: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&q=80',
          categoryId: catParaElla.id,
          isFeatured: false
        },
        {
          name: 'Cuir Impérial',
          slug: 'cuir-imperial',
          description: 'Notas ricas de cuero, tabaco y un sutil toque de coñac.\nPara el caballero moderno y sofisticado.',
          price: 240.00,
          stock: 20,
          imageUrl: 'https://images.unsplash.com/photo-1622618991746-fea47794261f?auto=format&fit=crop&q=80',
          categoryId: catParaEl.id,
          isFeatured: false
        }
      ]
    });
    console.log("Database seeded successfully.");
  } catch (error) {
    console.error("Failed to seed database:", error);
  }
}
