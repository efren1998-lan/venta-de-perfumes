import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Check if we already seeded
    const count = await prisma.category.count();
    if (count > 0) {
      return NextResponse.json({ message: 'Database already seeded' });
    }

    const catForHer = await prisma.category.create({
      data: { name: 'For Her', slug: 'for-her' }
    });

    const catForHim = await prisma.category.create({
      data: { name: 'For Him', slug: 'for-him' }
    });

    const catUnisex = await prisma.category.create({
      data: { name: 'Unisex', slug: 'unisex' }
    });

    await prisma.product.createMany({
      data: [
        {
          name: 'Nuit Étoilée',
          slug: 'nuit-etoilee',
          description: 'A captivating blend of midnight jasmine and dark vanilla.\nPerfect for elegant evenings and leaving a lasting impression.',
          price: 185.00,
          stock: 50,
          imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80',
          categoryId: catForHer.id,
          isFeatured: true
        },
        {
          name: 'Bois Sombre',
          slug: 'bois-sombre',
          description: 'Deep sandalwood meets spicy black pepper and amber.\nA masculine scent that commands the room.',
          price: 210.00,
          stock: 30,
          imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80',
          categoryId: catForHim.id,
          isFeatured: true
        },
        {
          name: 'Lumière Dorée',
          slug: 'lumiere-doree',
          description: 'Sun-drenched citrus interlaced with soft white musk.\nA radiant and uplifting fragrance for any occasion.',
          price: 160.00,
          stock: 100,
          imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80',
          categoryId: catUnisex.id,
          isFeatured: true
        },
        {
          name: 'Oud Suprême',
          slug: 'oud-supreme',
          description: 'The rarest agarwood blended with Turkish rose.\nAn opulent masterpiece of modern perfumery.',
          price: 350.00,
          stock: 15,
          imageUrl: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80',
          categoryId: catUnisex.id,
          isFeatured: true
        }
      ]
    });

    return NextResponse.json({ message: 'Seeding completed successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}
