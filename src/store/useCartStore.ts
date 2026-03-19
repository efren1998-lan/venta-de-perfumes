import { create } from 'zustand';

export interface CartItem {
  id: string; // Product ID
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  setDrawerOpen: (open: boolean) => void;
  toggleDrawer: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isDrawerOpen: false,
  addItem: (product) => {
    set((state) => {
      const existing = state.items.find(i => i.id === product.id);
      const newItems = existing 
        ? state.items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...state.items, { ...product, quantity: 1 }];
      
      return { 
        items: newItems,
        isDrawerOpen: true // Auto-open drawer when adding item
      };
    });
  },
  removeItem: (id) => {
    set((state) => ({ items: state.items.filter(i => i.id !== id) }));
  },
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }
    set((state) => ({
      items: state.items.map(i => i.id === id ? { ...i, quantity } : i)
    }));
  },
  clearCart: () => set({ items: [] }),
  getCartTotal: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  setDrawerOpen: (open) => set({ isDrawerOpen: open }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen }))
}));
