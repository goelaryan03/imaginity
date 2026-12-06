import React, { useEffect, useRef } from 'react';

export default function HeroSection({ onOpenUpload }) {
  const heroRef = useRef(null);
  const overlayRef = useRef(null);
  const spoolRef = useRef(null);
  const gantryRef = useRef(null);
  const nozzleRef = useRef(null);
  const clipRectRef = useRef(null);
  const beamRef = useRef(null);
  const readoutRef = useRef(null);
  const barRef = useRef(null);
  const nibRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      ticking = false;
      const hero = heroRef.current;
      if (!hero) return;
      if (reduceMotion.matches) {
        clipRectRef.current?.setAttribute('y', '26');
        clipRectRef.current?.setAttribute('height', '160');
        return;
      }
      const rect = hero.getBoundingClientRect();
      const runway = Math.max(1, hero.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / runway));

      if (overlayRef.current) overlayRef.current.style.transform = `translate3d(0, ${-p * 26}px, 0)`;
      if (spoolRef.current) spoolRef.current.style.transform = `rotate(${p * 180}deg)`;

      const sweepX = Math.sin(p * Math.PI * 2) * 76;
      const riseY = -p * 106;
      if (gantryRef.current) gantryRef.current.style.transform = `translate3d(0, ${riseY}px, 0)`;
      if (nozzleRef.current) nozzleRef.current.style.transform = `translate3d(calc(-50% + ${sweepX}px), 0, 0)`;

      const currentH = p * 154;
      const currentY = 180 - currentH;
      clipRectRef.current?.setAttribute('y', currentY.toFixed(1));
      clipRectRef.current?.setAttribute('height', currentH.toFixed(1));

      if (beamRef.current) {
        if (p > 0.02 && p < 0.98) {
          const halfW = Math.max(10, 62 * (1 - p * 0.72));
          beamRef.current.setAttribute('x1', (180 - halfW).toFixed(1));
          beamRef.current.setAttribute('x2', (180 + halfW).toFixed(1));
          beamRef.current.setAttribute('y1', currentY.toFixed(1));
          beamRef.current.setAttribute('y2', currentY.toFixed(1));
          beamRef.current.setAttribute('opacity', '0.9');
        } else {
          beamRef.current.setAttribute('opacity', '0');
        }
      }

      const pct = Math.round(p * 100);
      if (readoutRef.current) readoutRef.current.textContent = pct >= 99 ? '100% Complete' : `${pct}% Printed`;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
      if (nibRef.current) nibRef.current.style.left = `${pct}%`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative h-[135vh] sm:h-[148vh] th-bg-primary">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 blueprint-grid" />

        {/* 100% Theme-Reactive 3D Layered Sculptural Ribbon Overlay */}
        <div ref={overlayRef} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-start lg:justify-center opacity-55">
          <svg viewBox="0 0 820 520" className="w-[92vw] max-w-[740px] h-auto select-none -translate-x-6 lg:-translate-x-20" fill="none">
            <defs>
              <linearGradient id="ribBody1" x1="80" y1="80" x2="740" y2="440" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--c-surface)" stopOpacity="0.34" />
                <stop offset="50%" stopColor="var(--c-primary-light)" stopOpacity="0.48" />
                <stop offset="100%" stopColor="var(--c-surface)" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="ribBody2" x1="120" y1="140" x2="700" y2="380" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--c-surface)" stopOpacity="0.46" />
                <stop offset="60%" stopColor="var(--c-primary-deep)" stopOpacity="0.38" />
                <stop offset="100%" stopColor="var(--c-accent)" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="ribRim" x1="60" y1="160" x2="760" y2="320" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--c-surface)" stopOpacity="0.15" />
                <stop offset="45%" stopColor="var(--c-accent)" stopOpacity="0.85" />
                <stop offset="100%" stopColor="var(--c-surface)" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path d="M55 320 C165 215, 300 415, 435 280 C560 155, 665 340, 765 245 C740 355, 610 435, 465 375 C320 315, 195 450, 55 320 Z" fill="url(#ribBody1)" stroke="var(--c-surface)" strokeOpacity="0.28" strokeWidth="1.4" />
            <path d="M90 250 C205 120, 345 345, 475 205 C590 80, 695 255, 745 190 C710 295, 580 355, 455 290 C325 225, 200 365, 90 250 Z" fill="url(#ribBody2)" stroke="url(#ribRim)" strokeWidth="2.2" />
            <path d="M140 190 C250 95, 365 270, 495 145 C585 60, 670 175, 725 145" stroke="var(--c-surface)" strokeOpacity="0.52" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M125 206 C240 112, 355 288, 488 164 C582 78, 668 192, 720 162" stroke="var(--c-accent)" strokeOpacity="0.72" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle 420px at 78% 42%, var(--c-accent-soft), transparent 72%), radial-gradient(circle 340px at 18% 72%, var(--c-accent-soft), transparent 75%)' }} />

        <svg aria-hidden="true" viewBox="0 0 1440 860" className="pointer-events-none absolute inset-0 w-full h-full" preserveAspectRatio="none" fill="none">
          <path d="M-80 690 C280 540, 560 770, 960 470 C1190 295, 1340 240, 1520 180" stroke="var(--c-accent)" strokeWidth="10" opacity="0.16" />
          <path d="M-80 690 C280 540, 560 770, 960 470 C1190 295, 1340 240, 1520 180" stroke="var(--c-accent)" strokeWidth="2" opacity="0.82" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-5xl sm:text-7xl xl:text-[86px] font-bold tracking-[-0.04em] th-text-on-primary leading-[0.97]">
                Print Your
                <br />
                <span className="font-serif italic font-normal rim-text-glow">Imagination</span>
                <span className="inline-block align-baseline ml-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4">
                  <svg viewBox="0 0 16 16" fill="none" className="w-full h-full"><polygon points="8,1 15,8 8,15 1,8" fill="var(--c-accent)" /></svg>
                </span>
              </h1>
              <p className="text-lg sm:text-xl th-text-on-primary-muted font-light tracking-wide">Layer by layer reality.</p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenUpload}
                  className="sheen-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl th-bg-accent th-text-on-accent font-bold text-sm sm:text-[15px] ring-2 ring-white/30 transition-transform hover:-translate-y-0.5"
                  style={{ boxShadow: '0 16px 36px -10px var(--c-accent-glow), inset 0 1px 0 rgba(255,255,255,0.45)' }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Upload .STL File</span>
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="sheen-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border th-border th-text-on-primary font-medium text-sm sm:text-[15px]"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <span>Explore Prints</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
              <div className="absolute -top-9 -right-1 sm:-right-3 z-20 pointer-events-none">
                <svg ref={spoolRef} viewBox="0 0 160 160" className="w-24 h-24 sm:w-32 sm:h-32" fill="none">
                  <circle cx="80" cy="80" r="74" fill="var(--c-surface)" stroke="var(--c-primary-deep)" strokeWidth="2.2" />
                  <circle cx="80" cy="80" r="64" stroke="var(--c-accent)" strokeWidth="11" />
                  <path d="M80 18 L88 46 L72 46 Z" fill="var(--c-primary)" stroke="var(--c-surface)" strokeWidth="1.5" />
                  <path d="M142 80 L114 88 L114 72 Z" fill="var(--c-primary)" stroke="var(--c-surface)" strokeWidth="1.5" />
                  <path d="M80 142 L72 114 L88 114 Z" fill="var(--c-primary)" stroke="var(--c-surface)" strokeWidth="1.5" />
                  <path d="M18 80 L46 72 L46 88 Z" fill="var(--c-primary)" stroke="var(--c-surface)" strokeWidth="1.5" />
                  <circle cx="80" cy="80" r="24" fill="var(--c-primary-deep)" />
                  <circle cx="80" cy="80" r="11" fill="var(--c-surface)" />
                </svg>
              </div>

              <div className="ambient-edge-frame relative z-10 w-full max-w-[465px] rounded-2xl th-bg-surface p-4 sm:p-5">
                <div className="flex items-center justify-between pb-3 mb-2.5 border-b th-surface-border pr-20 sm:pr-24">
                  <div className="flex items-center gap-2">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><polygon points="5,0 10,5 5,10 0,5" fill="var(--c-accent)" /></svg>
                    <span className="text-xs font-bold tracking-wider th-text-on-surface uppercase">Imaginity CoreXY</span>
                  </div>
                  <span ref={readoutRef} className="text-xs font-semibold th-text-on-surface-muted tabular-nums">0% Printed</span>
                </div>

                <div className="chamber-glass relative w-full aspect-[4/3] rounded-xl th-bg-deep overflow-hidden">
                  <div className="absolute inset-0 blueprint-grid opacity-80" />
                  <div ref={gantryRef} className="absolute inset-x-0 top-[148px] z-20">
                    <div className="h-1.5 w-full" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 55%, #94A3B8 100%)' }} />
                    <div ref={nozzleRef} className="absolute left-1/2 -top-4 -translate-x-1/2 flex flex-col items-center">
                      <div className="w-14 h-12 rounded-lg th-bg-surface border-2 flex items-center justify-center" style={{ borderColor: 'var(--c-primary-deep)' }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><polygon points="5,0 10,5 5,10 0,5" fill="var(--c-accent)" /></svg>
                      </div>
                      <svg width="22" height="20" viewBox="0 0 24 22" fill="none" className="-mt-0.5">
                        <rect x="6" y="0" width="12" height="7" rx="1.5" fill="var(--c-surface)" />
                        <path d="M8 7H16L13.5 16H10.5L8 7Z" fill="var(--c-accent)" />
                        <polygon points="12,16.5 14.5,19 12,21.5 9.5,19" fill="var(--c-accent)" />
                      </svg>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-[10px] flex items-end justify-center pointer-events-none">
                    <svg viewBox="0 0 360 220" className="w-[88%] max-w-[330px]" fill="none">
                      <defs>
                        <clipPath id="extrude-clip"><rect ref={clipRectRef} x="0" y="172" width="360" height="0" /></clipPath>
                        <linearGradient id="rimLightFacet" x1="180" y1="32" x2="246" y2="104" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="var(--c-accent)" stopOpacity="0.78" />
                          <stop offset="55%" stopColor="var(--c-surface)" stopOpacity="0.92" />
                          <stop offset="100%" stopColor="var(--c-primary-light)" stopOpacity="0.95" />
                        </linearGradient>
                        <linearGradient id="sideRimWash" x1="246" y1="72" x2="180" y2="180" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="var(--c-accent)" stopOpacity="0.32" />
                          <stop offset="45%" stopColor="var(--c-primary-light)" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="var(--c-primary-deep)" stopOpacity="1" />
                        </linearGradient>
                      </defs>
                      <polygon points="180,144 330,174 180,202 30,174" fill="var(--c-surface)" stroke="var(--c-primary-deep)" strokeWidth="1.6" />
                      <g opacity="0.28" transform="translate(0, 356) scale(1, -0.26)">
                        <g clipPath="url(#extrude-clip)">
                          <polygon points="114,72 180,104 180,180 136,158" fill="var(--c-surface)" />
                          <polygon points="246,72 180,104 180,180 224,158" fill="var(--c-primary-light)" />
                        </g>
                      </g>
                      <g stroke="var(--c-on-primary)" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="4 4">
                        <polygon points="180,32 246,72 224,158 180,180 136,158 114,72" />
                        <line x1="180" y1="32" x2="180" y2="180" />
                      </g>
                      <g clipPath="url(#extrude-clip)">
                        <polygon points="114,72 180,104 180,180 136,158" fill="var(--c-surface)" stroke="var(--c-primary-deep)" strokeWidth="1.4" />
                        <polygon points="246,72 180,104 180,180 224,158" fill="url(#sideRimWash)" stroke="var(--c-surface)" strokeWidth="1.4" />
                        <polygon points="180,32 114,72 180,104" fill="var(--c-surface)" fillOpacity="0.92" stroke="var(--c-primary-deep)" strokeWidth="1.4" />
                        <polygon points="180,32 246,72 180,104" fill="url(#rimLightFacet)" stroke="var(--c-accent)" strokeWidth="1.4" />
                        <line x1="180" y1="32" x2="246" y2="72" stroke="var(--c-accent)" strokeWidth="2" strokeOpacity="0.85" />
                      </g>
                      <line ref={beamRef} x1="118" y1="172" x2="242" y2="172" stroke="var(--c-accent)" strokeWidth="2.6" opacity="0" />
                    </svg>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="stage-reflection w-4/5 h-6 -mt-1 rounded-full pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none">
          <div className="relative w-32 h-[2px] overflow-visible" style={{ background: 'var(--c-track)' }}>
            <div ref={barRef} className="h-full w-0 th-bg-accent" />
            <svg ref={nibRef} className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-3 h-3" viewBox="0 0 12 12" fill="none">
              <polygon points="6,0.5 11.5,6 6,11.5 0.5,6" fill="var(--c-accent)" stroke="var(--c-surface)" strokeWidth="1" />
            </svg>
          </div>
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase th-text-on-primary-muted">Scroll to Print</span>
        </div>
      </div>
    </section>
  );
}
