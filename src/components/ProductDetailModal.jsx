import React, { useEffect, useState } from 'react';
import { CURRENCY_SYMBOL, buildInstagramOrderMessage } from '../config';
import { openInstagramDM } from '../utils/instagram';
import { useToast } from '../context/ToastContext';

export default function ProductDetailModal({ product, onClose }) {
  const [idx, setIdx] = useState(0);
  const { addToast } = useToast();

  useEffect(() => {
    setIdx(0);
  }, [product?.id]);

  if (!product) return null;

  const images = Array.isArray(product.images) && product.images.length > 0 ? product.images : [{ url: product.imageUrl, label: 'Studio' }];
  const current = images[idx % images.length];

  const handleOrder = () =>
    openInstagramDM({
      message: buildInstagramOrderMessage(product),
      addToast,
      toastText: `Product code ${product.code} copied! Paste it in our Instagram DM`,
    });

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-royal-950/80 flex items-center justify-center p-4 overflow-y-auto">
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl rounded-3xl bg-white text-royal-900 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button type="button" onClick={onClose} className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-xl bg-royal-900 hover:bg-tomato-500 text-white font-bold">×</button>
        <div className="md:col-span-7 bg-royal-900 p-5">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-royal-950">
            <img src={current.url} alt={product.name} className="w-full h-full object-cover" />
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => setIdx((p) => (p - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white hover:bg-tomato-500 hover:text-white text-royal-900 font-bold">‹</button>
                <button type="button" onClick={() => setIdx((p) => (p + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white hover:bg-tomato-500 hover:text-white text-royal-900 font-bold">›</button>
              </>
            )}
          </div>
        </div>
        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase font-bold text-tomato-600 border-l-2 border-tomato-500 pl-2">{product.category}</span>
              <span className="text-xs font-bold tracking-wider text-royal-800">{product.code}</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-royal-900">{product.name}</h3>
            <p className="mt-2 text-2xl font-bold text-royal-800">{CURRENCY_SYMBOL}{Number(product.price).toLocaleString('en-IN')}</p>
            <p className="mt-4 text-sm text-royal-900/75">{product.description}</p>
            <p className="mt-4 text-xs text-royal-900/70"><strong>Dimensions:</strong> {product.dimensions}</p>
            <p className="mt-1 text-xs text-royal-900/70"><strong>Material:</strong> {product.material}</p>
          </div>
          <button type="button" onClick={handleOrder} className="mt-8 w-full py-3.5 rounded-2xl bg-tomato-500 hover:bg-royal-800 text-white font-semibold text-sm transition-colors">
            Order on Instagram
          </button>
        </div>
      </div>
    </div>
  );
}
