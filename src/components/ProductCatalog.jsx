import React, { useMemo, useState } from 'react';
import { PRODUCT_CATEGORIES } from '../config';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';

export default function ProductCatalog({ onBackHome }) {
  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => (selectedCategory === 'All' || p.category === selectedCategory) && (!q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)));
  }, [products, selectedCategory, searchQuery]);

  return (
    <section className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button type="button" onClick={onBackHome} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border th-border th-bg-deep th-text-on-primary text-xs sm:text-sm font-semibold">
          ← Back to Home
        </button>
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search name or code (IMG-001)" className="w-full sm:w-80 px-4 py-2.5 rounded-xl th-bg-deep border th-border text-sm th-text-on-primary placeholder:opacity-55 focus:outline-none" />
      </div>

      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] th-text-on-primary-muted font-semibold mb-2">Complete Catalog</p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] th-text-on-primary">
          All <span className="font-serif italic font-normal rim-text-glow">3D Editions</span>
        </h1>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 mb-8 border-b th-border">
        <div className="flex flex-wrap items-center gap-5">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button key={cat} type="button" onClick={() => setSelectedCategory(cat)} className={`pb-2 text-xs sm:text-sm uppercase tracking-[0.12em] border-b-2 ${selectedCategory === cat ? 'th-text-on-primary font-bold' : 'th-text-on-primary-muted border-transparent'}`} style={{ borderColor: selectedCategory === cat ? 'var(--c-accent)' : 'transparent' }}>
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold th-text-on-primary tabular-nums">{filtered.length} editions</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => <ProductCard key={product.id} product={product} onSelect={setActiveProduct} />)}
      </div>

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </section>
  );
}
