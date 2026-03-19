import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/products
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get('category');
    const search = searchParams.get('search');

    const where: any = {};
    if (categoryId) where.categoryId = categoryId;
    if (search) {
      where.OR = [
        { name: { contains: search } }, // Case-insensitive in Postgres, but SQLite needs specific handling or just contains
        { description: { contains: search } }
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/products (Admin only ideally, but keeping simple for MVP)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, slug, description, price, stock, imageUrl, categoryId, isFeatured } = body;

    const product = await prisma.product.create({
      data: { name, slug, description, price, stock, imageUrl, categoryId, isFeatured }
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Failed to create product:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
