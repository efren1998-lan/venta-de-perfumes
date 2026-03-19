"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductCarousel({ imageUrl, alt }: { imageUrl?: string | null, alt: string }) {
  const images = imageUrl 
    ? [imageUrl, imageUrl + "&variant=2", imageUrl + "&variant=3"] 
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-charcoal-800 bg-charcoal-900 absolute inset-0">
        Sin Imagen
      </div>
    );
  }

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-full group">
      <img
        src={images[currentIndex]}
        alt={`${alt} view ${currentIndex + 1}`}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
      />
      
      {/* Navigation Arrows */}
      <button 
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-charcoal-900/50 hover:bg-gold-600/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-charcoal-900/50 hover:bg-gold-600/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md"
      >
        <ChevronRight size={20} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-gold-400' : 'bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
