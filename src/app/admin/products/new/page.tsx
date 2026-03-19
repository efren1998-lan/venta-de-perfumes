"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AddToCartButton from "@/app/product/[slug]/AddToCartButton";

export default function AdminAddProduct() {
  const router = useRouter();
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    stock: "10",
    imageUrl: "",
    categoryId: "",
    isFeatured: false,
  });
  
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Preview Product State
  const previewProduct = {
    id: "preview-id",
    name: formData.name || "Product Name",
    price: parseFloat(formData.price) || 0,
    imageUrl: formData.imageUrl || undefined,
  };

  useEffect(() => {
    // Fetch categories on mount
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
          if (data.length > 0) {
            setFormData(prev => ({ ...prev, categoryId: data[0].id }));
          }
        }
      });
  }, []);

  // Generate slug automatically based on name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    setFormData({ ...formData, name, slug });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create product");

      setSuccess(`Product "${data.name}" created successfully!`);
      // Reset form (except category)
      setFormData(prev => ({
        ...prev,
        name: "",
        slug: "",
        description: "",
        price: "",
        imageUrl: "",
        isFeatured: false,
      }));
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-32 px-6 lg:px-12 max-w-7xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-12 border-b border-white/10 pb-6">
        Add New Fragrance
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form Section */}
        <div className="glass p-8 rounded-sm text-sm">
          <h2 className="text-xl font-playfair font-bold text-gold-400 mb-6 uppercase tracking-widest">
            Product Details
          </h2>
          
          {error && <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-3 rounded mb-6">{error}</div>}
          {success && <div className="bg-green-900/50 border border-green-500/50 text-green-200 p-3 rounded mb-6">{success}</div>}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Name</label>
                <input 
                  type="text" required value={formData.name} onChange={handleNameChange}
                  className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-gold-500"
                  placeholder="Midnight Rose"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Slug</label>
                <input 
                  type="text" required value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})}
                  className="w-full bg-charcoal-900/50 border border-white/10 rounded px-4 py-2 text-gray-400 outline-none"
                  placeholder="midnight-rose"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Category</label>
              <select 
                required value={formData.categoryId} onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-gold-500"
              >
                <option value="" disabled>Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Price ($)</label>
                <input 
                  type="number" step="0.01" required min="0" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white outline-none focus:border-gold-500"
                  placeholder="150.00"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Stock</label>
                <input 
                  type="number" required min="0" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Image URL</label>
              <input 
                type="url" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white outline-none focus:border-gold-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Description</label>
              <textarea 
                required rows={4} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full bg-charcoal-900 border border-white/10 rounded px-4 py-2 text-white outline-none focus:border-gold-500"
                placeholder="Describe the fragrance notes..."
              ></textarea>
            </div>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="checkbox" checked={formData.isFeatured} onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                className="w-4 h-4 text-gold-600 bg-charcoal-900 border-white/10 rounded focus:ring-gold-500 focus:ring-2"
              />
              <span className="text-gray-300">Feature on Homepage</span>
            </label>

            <button 
              type="submit" disabled={loading}
              className="w-full bg-gold-600 hover:bg-gold-500 text-white font-medium tracking-widest py-3 rounded-sm transition-colors uppercase disabled:opacity-50 mt-4"
            >
              {loading ? "Creating..." : "Save Product"}
            </button>
          </form>
        </div>

        {/* Live Preview Section */}
        <div className="sticky top-32 h-fit">
          <h2 className="text-xl font-playfair font-bold text-white mb-6 uppercase tracking-widest">
            Live Preview
          </h2>
          
          <div className="group flex flex-col max-w-sm mx-auto p-4 border border-white/10 rounded-sm bg-charcoal-900/30">
            <div className="aspect-[4/5] relative mb-6 overflow-hidden bg-charcoal-900 rounded-sm">
              <div className="absolute inset-0 bg-gold-400/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
              {formData.imageUrl ? (
                <img 
                  src={formData.imageUrl} 
                  alt="Preview"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400"; // Fallback image
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-charcoal-800 text-sm p-4 text-center">
                  Image Preview <br/> (Paste URL)
                </div>
              )}
            </div>
            
            <div className="flex flex-col mb-6">
              <p className="text-[10px] text-gold-600 uppercase tracking-widest mb-1">
                {categories.find(c => c.id === formData.categoryId)?.name || "CATEGORY"}
              </p>
              <h3 className="text-2xl font-playfair font-medium text-white group-hover:text-gold-400 transition-colors">
                {formData.name || "Product Name"}
              </h3>
              <p className="text-gray-400 mt-2">${(parseFloat(formData.price) || 0).toFixed(2)}</p>
              
              <div className="mt-4 text-sm text-gray-500 border-t border-white/5 pt-4 line-clamp-3">
                {formData.description || "Product description will appear here..."}
              </div>
            </div>

            {/* Test Add to Cart Button */}
            <AddToCartButton 
              product={previewProduct} 
              disabled={parseInt(formData.stock) <= 0 || !formData.name || !formData.price} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
