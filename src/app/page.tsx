import { prisma } from '@/lib/prisma';
import Hero from '@/components/home/Hero';
import FeaturedMonth from '@/components/home/FeaturedMonth';
import Metrics from '@/components/home/Metrics';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import BrandStory from '@/components/home/BrandStory';
import Process from '@/components/home/Process';
import CategoriesSection from '@/components/home/CategoriesSection';
import ChoiceQuiz from '@/components/home/ChoiceQuiz';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

export const revalidate = 60;

export default async function Home() {
  const featuredProducts = await prisma.product.findMany({
    where: { isFeatured: true },
    take: 6,
    include: { category: true }
  });
  
  const categories = await prisma.category.findMany({ take: 4 });

  return (
    <div className="flex flex-col min-h-screen overflow-hidden bg-black-deep">
      <Hero />
      <FeaturedMonth />
      <FeaturedProducts products={featuredProducts} />
      <BrandStory />
      <Metrics />
      <Process />
      <CategoriesSection categories={categories} />
      <ChoiceQuiz />
      <Testimonials />
      <Newsletter />
    </div>
  );
}


