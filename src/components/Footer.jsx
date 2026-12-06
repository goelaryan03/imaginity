import React from 'react';
import { BRAND_NAME, INSTAGRAM_HANDLE, INSTAGRAM_PROFILE_URL } from '../config';

export default function Footer({ onAdminTrigger, onOpenTheme }) {
  return (
    <footer className="border-t" style={{ background: 'var(--c-primary-deep)', borderColor: 'var(--c-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-bold tracking-[0.14em] text-xs uppercase" style={{ color: 'var(--c-on-primary)' }}>{BRAND_NAME}</span>
        <p className="text-xs sm:text-sm select-none" style={{ color: 'var(--c-on-primary-muted)' }}>
          <span role="button" tabIndex={0} onClick={onAdminTrigger} className="cursor-default">©</span> 2026 {BRAND_NAME}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <button type="button" onClick={onOpenTheme} className="px-3.5 py-2 rounded-xl border text-xs font-semibold" style={{ background: 'var(--c-primary)', color: 'var(--c-on-primary)', borderColor: 'var(--c-border)' }}>
            Theme Colors
          </button>
          <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm" style={{ color: 'var(--c-on-primary-muted)' }}>
            @{INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
    </footer>
  );
}
