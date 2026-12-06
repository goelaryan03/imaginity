import React, { useState } from 'react';
import { CURRENCY_SYMBOL, INSTAGRAM_DM_URL, buildInstagramOrderMessage } from '../config';
import { getOptimizedImageUrl } from '../services/cloudinary';
import { copyToClipboard } from '../utils/clipboard';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product, onSelect }) {
  const images = Array.isArray(product.images) && product.images.length > 0 ? product.images : [{ url: product.imageUrl, label: 'Studio' }];
  const [slideIdx, setSlideIdx] = useState(0);
  const { addToast } = useToast();
  const current = images[slideIdx] || images[0];

  const handleNav = (e, dir) => { e.stopPropagation(); setSlideIdx((p) => (p + dir + images.length) % images.length); };
  const handleCopy = async (e) => { e.stopPropagation(); await copyToClipboard(product.code); addToast(`Copied ${product.code}`, 'success', 2200); };
  const handleOrder = async (e) => {
    e.stopPropagation();
    await copyToClipboard(buildInstagramOrderMessage(product));
    addToast('Product code copied! Paste it in our Instagram DM', 'success', 3600);
    window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <article onClick={() => onSelect(product)} className="studio-card group cursor-pointer rounded-2xl overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden th-bg-deep">
        <img src={getOptimizedImageUrl(current.url, 500)} alt={product.name} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase th-bg-deep th-text-on-primary">{product.category}</span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase th-bg-surface th-text-on-surface">{current.label || 'Studio'}</span>
        {images.length > 1 && (
          <>
            <button type="button" onClick={(e) => handleNav(e, -1)} aria-label="Previous image" className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-9 rounded-xl th-bg-surface th-text-on-surface shadow-md font-bold">‹</button>
            <button type="button" onClick={(e) => handleNav(e, 1)} aria-label="Next image" className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-9 rounded-xl th-bg-surface th-text-on-surface shadow-md font-bold">›</button>
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1.5 rounded-lg bg-black/55 flex items-center gap-2">
              {images.map((_, i) => (
                <button key={i} type="button" onClick={(e) => { e.stopPropagation(); setSlideIdx(i); }} aria-label={`Image ${i + 1}`}>
                  {i === slideIdx ? <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,0 10,5 5,10 0,5" fill="var(--c-accent)" /></svg> : <svg width="8" height="8" viewBox="0 0 10 10"><polygon points="5,1 9,5 5,9 1,5" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" /></svg>}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <button type="button" onClick={handleCopy} className="pl-2 text-xs font-bold tracking-wider th-text-on-surface" style={{ borderLeft: '2px solid var(--c-accent)' }}>{product.code}</button>
          <span className="font-bold text-base sm:text-lg th-text-on-surface tabular-nums">{CURRENCY_SYMBOL}{Number(product.price).toLocaleString('en-IN')}</span>
        </div>
        <h3 className="text-[17px] font-bold th-text-on-surface line-clamp-1">{product.name}</h3>
        <p className="mt-1.5 text-xs sm:text-sm th-text-on-surface-muted line-clamp-2 flex-1">{product.description}</p>
        <button type="button" onClick={handleOrder} className="sheen-btn mt-5 w-full py-2.5 px-4 rounded-xl th-bg-primary th-text-on-primary font-semibold text-xs sm:text-sm">Order on Instagram</button>
      </div>
    </article>
  );
}
