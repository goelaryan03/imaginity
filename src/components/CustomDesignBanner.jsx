import React from 'react';
import { buildCustomOrderMessage } from '../config';
import { openInstagramDM } from '../utils/instagram';
import { useToast } from '../context/ToastContext';

export default function CustomDesignBanner({ onOpenUpload }) {
  const { addToast } = useToast();
  const handleCustom = () =>
    openInstagramDM({
      message: buildCustomOrderMessage(),
      addToast,
      toastText: 'First message template copied! Paste it in our Instagram DM',
    });

  return (
    <section id="custom-order" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="studio-card rounded-3xl p-8 sm:p-12 lg:p-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b th-surface-border">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] th-text-accent font-bold">Bespoke Commissions</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold th-text-on-surface">
              Have a Custom Idea? <span className="font-serif italic font-normal rim-text-surface">Let&apos;s 3D Print It.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onOpenUpload} className="sheen-btn px-7 py-4 rounded-2xl th-bg-accent th-text-on-accent font-bold text-sm" style={{ boxShadow: '0 14px 30px -10px var(--c-accent-glow)' }}>Upload .STL File</button>
            <button type="button" onClick={handleCustom} className="sheen-btn px-6 py-4 rounded-2xl border th-surface-border th-surface-subtle th-text-on-surface font-semibold text-sm">DM for Custom Order</button>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="pl-5" style={{ borderLeft: '2px solid var(--c-accent)' }}><p className="text-xs font-bold th-text-accent">STEP 01</p><h3 className="mt-2 font-bold th-text-on-surface">Share Your Idea or Reference</h3></div>
          <div className="pl-5 border-l-2 th-surface-border"><p className="text-xs font-bold th-text-accent">STEP 02</p><h3 className="mt-2 font-bold th-text-on-surface">Design &amp; Quote</h3></div>
          <div className="pl-5 border-l-2 th-surface-border"><p className="text-xs font-bold th-text-accent">STEP 03</p><h3 className="mt-2 font-bold th-text-on-surface">Printed &amp; Delivered</h3></div>
        </div>
      </div>
    </section>
  );
}
