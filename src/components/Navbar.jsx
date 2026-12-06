import React from 'react';
import { BRAND_NAME, INSTAGRAM_HANDLE, buildCustomOrderMessage } from '../config';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { openInstagramDM } from '../utils/instagram';
import ImaginityLogo from './ImaginityLogo';

export default function Navbar({ onAdminTrigger, onNavigate }) {
  const { user } = useAuth();
  const { addToast } = useToast();

  const handleNavInstagram = () =>
    openInstagramDM({
      message: buildCustomOrderMessage(),
      addToast,
      toastText: 'First message template copied! Paste it in our Instagram DM',
    });

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b th-border th-bg-deep" style={{ boxShadow: '0 8px 24px -14px rgba(0,0,0,0.45)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4">
        <button type="button" onClick={() => onNavigate('home')} className="flex items-center gap-3 focus:outline-none">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{ background: '#FFFFFF', border: '1.5px solid #D4D4D8' }}>
            <ImaginityLogo size={28} />
          </span>
          <div className="flex flex-col leading-none text-left">
            <span className="font-bold tracking-[0.14em] text-[15px] th-text-on-primary uppercase">{BRAND_NAME}</span>
            <span className="text-[10px] tracking-[0.22em] th-text-on-primary-muted uppercase mt-1 font-medium">3D Atelier</span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-9 text-[13px] font-medium tracking-wide th-text-on-primary-muted">
          <button type="button" onClick={() => onNavigate('home')} className="hover:opacity-100">Home</button>
          <button type="button" onClick={() => onNavigate('products')} className="hover:opacity-100">All Products</button>
          <button type="button" onClick={() => onNavigate('home', 'custom-order')} className="hover:opacity-100">Commissions</button>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleNavInstagram}
            className="sheen-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold th-bg-surface th-text-on-surface"
          >
            <span className="hidden sm:inline">@{INSTAGRAM_HANDLE}</span>
            <span className="sm:hidden">DM</span>
          </button>
          <button type="button" onClick={onAdminTrigger} title="Studio Admin" aria-label="Admin Login" className="relative w-9 h-9 rounded-xl th-bg-primary border th-border th-text-on-primary flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8.5" r="3.5" /><path d="M5.5 19.5C6.8 16.4 9.2 15 12 15C14.8 15 17.2 16.4 18.5 19.5" />
            </svg>
            {user && <svg className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5" viewBox="0 0 12 12"><polygon points="6,0.5 11.5,6 6,11.5 0.5,6" fill="var(--c-accent)" stroke="var(--c-surface)" strokeWidth="1" /></svg>}
          </button>
        </div>
      </div>
    </header>
  );
}
