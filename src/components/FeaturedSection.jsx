import React, { useEffect, useRef, useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';

export default function FeaturedSection({ onViewAll }) {
  const { products } = useProducts();
  const stripRef = useRef(null);
  const [activeProduct, setActiveProduct] = useState(null);

  const featured = products.filter((p) => p.featured);
  const list = featured.length > 0 ? featured : products.slice(0, 4);

  useEffect(() => {
    if (stripRef.current) stripRef.current.scrollLeft = 0;
  }, [list.length]);

  return (
    <section id="featured-section" className="scroll-mt-20 relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t th-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] th-text-on-primary-muted font-semibold mb-2">Featured Editions</p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] th-text-on-primary">
            Objects in <span className="font-serif italic font-normal rim-text-glow">Relief &amp; Form</span>
          </h2>
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => stripRef.current?.scrollBy({ left: -340, behavior: 'smooth' })} className="hidden sm:flex w-10 h-10 rounded-xl border th-border th-bg-deep th-text-on-primary items-center justify-center">‹</button>
          <button type="button" onClick={() => stripRef.current?.scrollBy({ left: 340, behavior: 'smooth' })} className="hidden sm:flex w-10 h-10 rounded-xl border th-border th-bg-deep th-text-on-primary items-center justify-center">›</button>
          <button type="button" onClick={onViewAll} className="sheen-btn cta-luminous px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold">
            View All Products →
          </button>
        </div>
      </div>

      <div ref={stripRef} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
        {list.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-[278px] sm:w-[325px]">
            <ProductCard product={p} onSelect={setActiveProduct} />
          </div>
        ))}
        <button
          type="button"
          onClick={onViewAll}
          className="snap-start shrink-0 w-[210px] sm:w-[240px] rounded-2xl border th-border th-bg-deep p-6 flex flex-col items-center justify-center text-center gap-3"
        >
          <span className="w-12 h-12 rounded-2xl th-bg-surface th-text-on-surface flex items-center justify-center font-bold text-lg">→</span>
          <span className="text-sm font-bold th-text-on-primary">View All {products.length} Editions</span>
          <span className="text-xs th-text-on-primary-muted">Filter &amp; search catalog</span>
        </button>
      </div>

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </section>
  );
}
