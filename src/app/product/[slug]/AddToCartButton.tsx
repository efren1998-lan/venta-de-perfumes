"use client";

import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
  };
  disabled?: boolean;
};

export default function AddToCartButton({ product, disabled }: Props) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(state => state.addItem);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      onClick={handleAdd}
      disabled={disabled}
      className={`w-full py-4 rounded-sm font-medium tracking-widest font-playfair uppercase transition-all duration-300
        ${disabled 
          ? 'bg-charcoal-800 text-gray-500 cursor-not-allowed' 
          : added 
            ? 'bg-green-600/20 text-green-400 border border-green-500/50' 
            : 'bg-gold-600 hover:bg-gold-500 text-white'
        }
      `}
    >
      {disabled ? 'Agotado' : added ? 'Añadido al Carrito' : 'Añadir al Carrito'}
    </button>
  );
}
